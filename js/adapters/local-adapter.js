(function exposeLocalAdapter(global) {
  "use strict";

  const { storage } = global.APP_CONFIG;
  const { generateId, normalizeDocument, toIso } = global.AppUtils;
  const collections = ["participants", "gameSessions", "surveys", "prizes"];
  const keyFor = (name) => `${storage.prefix}:${name}`;
  const sessionKeyFor = (id) => `${storage.prefix}:session:${id}`;

  function parse(raw, fallback) {
    try {
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function readCollection(name) {
    if (!collections.includes(name)) throw new Error("Colección local no permitida.");
    return parse(global.localStorage.getItem(keyFor(name)), []);
  }

  function writeCollection(name, records) {
    global.localStorage.setItem(keyFor(name), JSON.stringify(records));
    return records;
  }

  function upsert(name, record) {
    const records = readCollection(name);
    const index = records.findIndex((item) => item.id === record.id);
    if (index >= 0) records[index] = record;
    else records.push(record);
    writeCollection(name, records);
    return record;
  }

  function getTabId() {
    const key = keyFor("tabId");
    let tabId = global.sessionStorage.getItem(key);
    if (!tabId) {
      tabId = generateId("tab");
      global.sessionStorage.setItem(key, tabId);
    }
    return tabId;
  }

  function saveSession(session) {
    global.sessionStorage.setItem(sessionKeyFor(session.id), JSON.stringify(session));
    global.sessionStorage.setItem(keyFor("activeGameSessionId"), session.id);
    return session;
  }

  function getSession(id) {
    return parse(global.sessionStorage.getItem(sessionKeyFor(id)), null);
  }

  function getActiveSession() {
    const id = global.sessionStorage.getItem(keyFor("activeGameSessionId"));
    return id ? getSession(id) : null;
  }

  function clearActiveSession() {
    const id = global.sessionStorage.getItem(keyFor("activeGameSessionId"));
    if (id) global.sessionStorage.removeItem(sessionKeyFor(id));
    global.sessionStorage.removeItem(keyFor("activeGameSessionId"));
  }

  function getPreference(name, fallback) {
    const value = global.localStorage.getItem(keyFor(`preference:${name}`));
    return value == null ? fallback : parse(value, fallback);
  }

  function setPreference(name, value) {
    global.localStorage.setItem(keyFor(`preference:${name}`), JSON.stringify(value));
    return value;
  }

  function migrateLegacyData() {
    const marker = keyFor("legacyMigrated");
    if (global.localStorage.getItem(marker) === "true") return;

    const participants = readCollection("participants");
    const sessions = readCollection("gameSessions");
    const prizes = readCollection("prizes");
    const legacyRegistrations = parse(global.localStorage.getItem(storage.legacyRegistrations), []);
    const legacyScores = parse(global.localStorage.getItem(storage.legacyScores), []);
    const byDocument = new Map(participants.map((item) => [item.documentNumber, item]));

    legacyRegistrations.forEach((legacy) => {
      const documentNumber = normalizeDocument(legacy.id);
      if (!documentNumber || byDocument.has(documentNumber)) return;
      const participant = {
        id: generateId("participant"),
        name: String(legacy.name || "Participante").trim(),
        documentNumber,
        dataPolicyAccepted: false,
        dataPolicyAcceptedAt: null,
        dataPolicyVersion: "legacy-no-consent-record",
        registeredAt: toIso(legacy.ts || Date.now()),
        status: "registered",
      };
      participants.push(participant);
      byDocument.set(documentNumber, participant);
    });

    legacyScores.forEach((legacy) => {
      const documentNumber = normalizeDocument(legacy.id);
      let participant = byDocument.get(documentNumber);
      if (!participant && documentNumber) {
        participant = {
          id: generateId("participant"),
          name: String(legacy.name || "Participante").trim(),
          documentNumber,
          dataPolicyAccepted: false,
          dataPolicyAcceptedAt: null,
          dataPolicyVersion: "legacy-no-consent-record",
          registeredAt: toIso(legacy.ts || Date.now()),
          status: "finished",
        };
        participants.push(participant);
        byDocument.set(documentNumber, participant);
      }
      if (!participant || sessions.some((item) => item.participantId === participant.id && item.status === "finished")) return;
      participant.status = "finished";
      const game = {
        id: generateId("game"),
        participantId: participant.id,
        startedAt: toIso(legacy.ts || Date.now()),
        finishedAt: toIso(legacy.ts || Date.now()),
        score: Number(legacy.score || 0),
        correctAnswers: Number(legacy.score || 0),
        incorrectAnswers: Math.max(0, Number(legacy.total || 3) - Number(legacy.score || 0)),
        totalTime: null,
        status: "finished",
        categories: legacy.cats ? String(legacy.cats).split(" & ") : [],
      };
      sessions.push(game);
      prizes.push({
        id: generateId("prize"),
        participantId: participant.id,
        gameSessionId: game.id,
        status: "pending",
        deliveredAt: null,
      });
    });

    writeCollection("participants", participants);
    writeCollection("gameSessions", sessions);
    writeCollection("prizes", prizes);
    const legacyMusic = global.localStorage.getItem(storage.legacyMusic);
    if (legacyMusic != null && global.localStorage.getItem(keyFor("preference:musicEnabled")) == null) {
      setPreference("musicEnabled", legacyMusic !== "false");
    }
    global.localStorage.setItem(marker, "true");
  }

  function clearDevelopmentData() {
    collections.forEach((name) => global.localStorage.removeItem(keyFor(name)));
    clearActiveSession();
  }

  global.LocalDataAdapter = Object.freeze({
    init: migrateLegacyData,
    readCollection,
    writeCollection,
    upsert,
    getTabId,
    saveSession,
    getSession,
    getActiveSession,
    clearActiveSession,
    getPreference,
    setPreference,
    clearDevelopmentData,
  });
}(window));
