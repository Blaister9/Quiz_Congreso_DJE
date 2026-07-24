(function exposeServices(global) {
  "use strict";

  const config = global.APP_CONFIG;
  const utils = global.AppUtils;
  const local = global.LocalDataAdapter;
  const api = global.ApiDataAdapter;

  class AppError extends Error {
    constructor(code, message) {
      super(message);
      this.name = "AppError";
      this.code = code;
    }
  }

  const usingApi = () => config.dataSource === "api";

  const participantService = {
    async register(participantData) {
      const name = String(participantData.name || "").trim().replace(/\s+/g, " ");
      const documentNumber = utils.normalizeDocument(participantData.documentNumber);
      if (!name) throw new AppError("NAME_REQUIRED", "Ingresa tu nombre completo.");
      if (!documentNumber) throw new AppError("DOCUMENT_REQUIRED", "Ingresa tu número de identificación.");
      if (!/^\d+$/.test(documentNumber)) throw new AppError("DOCUMENT_INVALID", "El número de identificación solo puede contener números.");
      if (documentNumber.length < 4 || documentNumber.length > 20) throw new AppError("DOCUMENT_INVALID", "Ingresa un número de identificación válido.");
      if (!participantData.dataPolicyAccepted) throw new AppError("POLICY_REQUIRED", "Debes aceptar el tratamiento de datos para continuar.");

      const duplicate = await this.findByDocument(documentNumber);
      if (duplicate) {
        throw new AppError("DOCUMENT_DUPLICATE", "Este número de identificación ya está registrado.");
      }

      const participant = {
        id: utils.generateId("participant"),
        name,
        documentNumber,
        dataPolicyAccepted: true,
        dataPolicyAcceptedAt: utils.toIso(),
        dataPolicyVersion: config.dataPolicy.version,
        registeredAt: utils.toIso(),
        status: "registered",
      };
      if (usingApi()) {
        const { id, registeredAt, status, ...payload } = participant;
        return api.registerParticipant(payload);
      }
      return local.upsert("participants", participant);
    },

    async findByDocument(documentValue) {
      const documentNumber = utils.normalizeDocument(documentValue);
      if (usingApi()) {
        const result = await api.findParticipant(documentNumber);
        return Array.isArray(result) ? result[0] || null : result;
      }
      return local.readCollection("participants").find((item) => item.documentNumber === documentNumber) || null;
    },

    async findByLookup(value) {
      const raw = String(value || "").trim().replace(/\s+/g, " ");
      if (!raw) return [];
      if (usingApi()) {
        const result = await api.findParticipant(raw);
        return Array.isArray(result) ? result : result ? [result] : [];
      }
      const documentNumber = utils.normalizeDocument(raw);
      if (/^\d+$/.test(documentNumber)) {
        const participant = await this.findByDocument(documentNumber);
        return participant ? [participant] : [];
      }
      const normalizedName = utils.normalizeName(raw);
      const participants = await this.getAll();
      return participants.filter((item) => utils.normalizeName(item.name) === normalizedName);
    },

    async getAll() {
      if (usingApi()) return api.getParticipants();
      return local.readCollection("participants");
    },

    async updateStatus(participantId, status) {
      if (usingApi()) return null;
      const participant = local.readCollection("participants").find((item) => item.id === participantId);
      if (!participant) throw new AppError("PARTICIPANT_NOT_FOUND", "No se encontró el participante.");
      return local.upsert("participants", { ...participant, status });
    },
  };

  const gameService = {
    async createSession(participantId, initialProgress = {}) {
      if (usingApi()) {
        const created = await api.createGameSession({ participantId });
        const session = {
          ...created,
          tabId: local.getTabId(),
          progress: {
            selectedCategories: [], questions: [], questionIndex: 0, score: 0, answers: [], answered: false,
            surveySubmitted: false, ...initialProgress,
          },
        };
        local.saveSession(session);
        return session;
      }
      const participant = local.readCollection("participants").find((item) => item.id === participantId);
      if (!participant) throw new AppError("PARTICIPANT_NOT_FOUND", "No se encontró el participante.");
      const completed = local.readCollection("gameSessions").find((item) => item.participantId === participantId && item.status === "finished");
      if (completed) throw new AppError("GAME_ALREADY_FINISHED", "Esta participación ya fue finalizada.");

      const id = utils.generateId("game");
      const startedAt = utils.toIso();
      const game = {
        id,
        participantId,
        startedAt,
        finishedAt: null,
        score: 0,
        correctAnswers: 0,
        incorrectAnswers: 0,
        totalTime: null,
        status: "in_progress",
        categories: initialProgress.categories || [],
      };
      local.upsert("gameSessions", game);
      local.saveSession({
        ...game,
        tabId: local.getTabId(),
        progress: {
          selectedCategories: [],
          questions: [],
          questionIndex: 0,
          score: 0,
          answers: [],
          answered: false,
          surveySubmitted: false,
          ...initialProgress,
        },
      });
      await participantService.updateStatus(participantId, "in_progress");
      return local.getSession(id);
    },

    async saveProgress(sessionId, progress) {
      const session = local.getSession(sessionId);
      if (!session) throw new AppError("SESSION_NOT_FOUND", "No fue posible recuperar la sesión local.");
      if (session.status === "finished") throw new AppError("GAME_ALREADY_FINISHED", "Esta participación ya fue finalizada.");
      if (usingApi()) await api.saveGameProgress(sessionId, progress);
      return local.saveSession({ ...session, progress: { ...session.progress, ...progress } });
    },

    async finishGame(sessionId, result) {
      if (usingApi()) {
        const finished = await api.finishGame(sessionId, result);
        const session = local.getSession(sessionId);
        if (session) local.saveSession({ ...session, ...finished, progress: { ...session.progress, finished: true } });
        return finished;
      }
      const games = local.readCollection("gameSessions");
      const persisted = games.find((item) => item.id === sessionId);
      if (!persisted) throw new AppError("SESSION_NOT_FOUND", "No fue posible recuperar la sesión local.");
      if (persisted.status === "finished") return persisted;

      const finishedAt = utils.toIso();
      const finished = {
        ...persisted,
        finishedAt,
        score: Number(result.score || 0),
        correctAnswers: Number(result.correctAnswers || 0),
        incorrectAnswers: Number(result.incorrectAnswers || 0),
        totalTime: Math.max(0, Math.round((new Date(finishedAt) - new Date(persisted.startedAt)) / 1000)),
        status: "finished",
        categories: result.categories || persisted.categories || [],
      };
      local.upsert("gameSessions", finished);
      const session = local.getSession(sessionId);
      if (session) local.saveSession({ ...session, ...finished, progress: { ...session.progress, finished: true } });
      await participantService.updateStatus(finished.participantId, "finished");

      const prizes = local.readCollection("prizes");
      if (!prizes.some((item) => item.gameSessionId === sessionId)) {
        local.upsert("prizes", {
          id: utils.generateId("prize"),
          participantId: finished.participantId,
          gameSessionId: sessionId,
          status: "pending",
          deliveredAt: null,
        });
      }
      return finished;
    },

    async getActiveSession() {
      return local.getActiveSession();
    },

    async getCompletedByParticipant(participantId) {
      if (usingApi()) {
        const results = await global.AppServices.resultsService.getResults();
        return results.filter((item) => item.participant?.id === participantId && item.game?.status === "finished")
          .sort((a, b) => new Date(b.game.finishedAt) - new Date(a.game.finishedAt))[0]?.game || null;
      }
      return local.readCollection("gameSessions")
        .filter((item) => item.participantId === participantId && item.status === "finished")
        .sort((a, b) => new Date(b.finishedAt) - new Date(a.finishedAt))[0] || null;
    },

    async clearActiveSession() {
      local.clearActiveSession();
    },
  };

  const surveyService = {
    async saveSurvey(surveyData) {
      const rating = Number(surveyData.rating);
      const improvementComment = String(surveyData.improvementComment || "").trim();
      if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
        throw new AppError("RATING_REQUIRED", "Selecciona una calificación de 1 a 5 estrellas.");
      }
      if (rating < 5 && !improvementComment) {
        throw new AppError("COMMENT_REQUIRED", "Para calificaciones inferiores a 5 estrellas, cuéntanos qué podríamos mejorar.");
      }
      if (usingApi()) return api.saveSurvey({ ...surveyData, rating, improvementComment });
      const existing = local.readCollection("surveys").find((item) => item.gameSessionId === surveyData.gameSessionId);
      if (existing) throw new AppError("SURVEY_DUPLICATE", "La encuesta de esta participación ya fue enviada.");
      const survey = {
        id: utils.generateId("survey"),
        participantId: surveyData.participantId,
        gameSessionId: surveyData.gameSessionId,
        rating,
        improvementComment,
        answeredAt: utils.toIso(),
        submissionStatus: "saved_local",
      };
      return local.upsert("surveys", survey);
    },

    async findByGameSession(gameSessionId) {
      if (usingApi()) {
        const results = await global.AppServices.resultsService.getResults();
        return results.find((item) => item.game?.id === gameSessionId)?.survey || null;
      }
      return local.readCollection("surveys").find((item) => item.gameSessionId === gameSessionId) || null;
    },
  };

  const prizeService = {
    async updatePrizeStatus(prizeId, status) {
      if (!['pending', 'delivered'].includes(status)) throw new AppError("PRIZE_STATUS_INVALID", "El estado de premiación no es válido.");
      if (usingApi()) return api.updatePrize(prizeId, { status });
      const prize = local.readCollection("prizes").find((item) => item.id === prizeId);
      if (!prize) throw new AppError("PRIZE_NOT_FOUND", "No se encontró el registro de premiación.");
      if (prize.status === status) return prize;
      const updated = {
        ...prize,
        status,
        deliveredAt: status === "delivered" ? utils.toIso() : null,
      };
      return local.upsert("prizes", updated);
    },
  };

  const resultsService = {
    async getResults() {
      if (usingApi()) return api.getResults();
      const participants = local.readCollection("participants");
      const games = local.readCollection("gameSessions");
      const surveys = local.readCollection("surveys");
      const prizes = local.readCollection("prizes");
      const finishedGames = games.filter((item) => item.status === "finished").sort(utils.compareRanking);
      const positionByGame = new Map(finishedGames.map((game, index) => [game.id, index + 1]));

      return participants.map((participant) => {
        const game = games.filter((item) => item.participantId === participant.id)
          .sort((a, b) => new Date(b.startedAt) - new Date(a.startedAt))[0] || null;
        const survey = game ? surveys.find((item) => item.gameSessionId === game.id) || null : null;
        const prize = game ? prizes.find((item) => item.gameSessionId === game.id) || null : null;
        return {
          participant,
          game,
          survey,
          prize,
          position: game ? positionByGame.get(game.id) || null : null,
        };
      });
    },

    async getRanking() {
      const results = await this.getResults();
      return results.filter((item) => item.game?.status === "finished").sort((a, b) => utils.compareRanking(a.game, b.game));
    },

    async exportResults() {
      if (usingApi()) {
        const response = await api.exportResults();
        const filenameMatch = response.contentDisposition?.match(/filename="?([^";]+)"?/i);
        return { filename: filenameMatch?.[1] || `resultados-quiz-${new Date().toISOString().replace(/[:.]/g, "-")}.csv`, csv: response.data };
      }
      const results = await this.getResults();
      const headers = [
        "Nombre", "Documento enmascarado", "Fecha de registro", "Hora de registro", "Estado de participación",
        "Puntaje", "Correctas", "Incorrectas", "Tiempo utilizado", "Finalización", "Posición",
        "Satisfacción", "Comentario de mejora", "Estado del premio", "Entrega del premio",
      ];
      const rows = results.map(({ participant, game, survey, prize, position }) => [
        participant.name,
        utils.maskDocument(participant.documentNumber),
        utils.formatDate(participant.registeredAt),
        utils.formatTime(participant.registeredAt),
        game?.status === "finished" ? "Finalizado" : game?.status === "in_progress" ? "En curso" : "Registrado",
        game?.score ?? "",
        game?.correctAnswers ?? "",
        game?.incorrectAnswers ?? "",
        utils.formatDuration(game?.totalTime),
        game?.finishedAt ? `${utils.formatDate(game.finishedAt)} ${utils.formatTime(game.finishedAt)}` : "",
        position ?? "",
        survey?.rating ?? "",
        survey?.improvementComment ?? "",
        prize?.status === "delivered" ? "Entregado" : game?.status === "finished" ? "Pendiente" : "No aplica",
        prize?.deliveredAt ? `${utils.formatDate(prize.deliveredAt)} ${utils.formatTime(prize.deliveredAt)}` : "",
      ]);
      const csv = [headers, ...rows].map((row) => row.map(utils.protectCsvValue).join(",")).join("\r\n");
      const stamp = new Date().toISOString().replace(/[:.]/g, "-");
      return { filename: `resultados-quiz-${stamp}.csv`, csv: `\uFEFF${csv}` };
    },
  };

  const preferenceService = {
    async get(name, fallback) {
      return local.getPreference(name, fallback);
    },
    async set(name, value) {
      return local.setPreference(name, value);
    },
  };

  const developmentService = {
    async clearTemporaryData() {
      if (usingApi()) throw new AppError("LOCAL_ONLY", "La limpieza de desarrollo solo está disponible con el adaptador local.");
      local.clearDevelopmentData();
    },
  };

  async function init() {
    if (config.dataSource === "local") return local.init();
    return global.ApiDataAdapter.init();
  }

  global.AppServices = Object.freeze({
    init,
    AppError,
    participantService,
    gameService,
    surveyService,
    prizeService,
    resultsService,
    preferenceService,
    developmentService,
  });
}(window));
