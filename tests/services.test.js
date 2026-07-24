const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const { webcrypto } = require("node:crypto");

class MemoryStorage {
  constructor() {
    this.values = new Map();
  }
  getItem(key) { return this.values.has(key) ? this.values.get(key) : null; }
  setItem(key, value) { this.values.set(String(key), String(value)); }
  removeItem(key) { this.values.delete(String(key)); }
  clear() { this.values.clear(); }
}

function createApplicationContext() {
  const context = {
    console,
    crypto: webcrypto,
    Date,
    Intl,
    Math,
    Blob,
    fetch,
    localStorage: new MemoryStorage(),
    sessionStorage: new MemoryStorage(),
  };
  context.window = context;
  vm.createContext(context);
  [
    "js/config.js",
    "js/utils.js",
    "js/adapters/local-adapter.js",
    "js/adapters/api-adapter.js",
    "js/services.js",
  ].forEach((file) => {
    const source = fs.readFileSync(path.join(__dirname, "..", file), "utf8");
    vm.runInContext(source, context, { filename: file });
  });
  return context;
}

async function expectAppError(action, code) {
  await assert.rejects(action, (error) => error?.code === code);
}

async function run() {
  const app = createApplicationContext();
  const services = app.AppServices;
  await services.init();

  assert.equal(app.AppUtils.normalizeDocument(" 1.234 567-890 "), "1234567890");
  assert.equal(app.AppUtils.maskDocument("1234567890"), "******7890");

  await expectAppError(
    () => services.participantService.register({ name: "Participante Prueba", documentNumber: "123456", dataPolicyAccepted: false }),
    "POLICY_REQUIRED",
  );
  await expectAppError(
    () => services.participantService.register({ name: "Participante Prueba", documentNumber: "12A456", dataPolicyAccepted: true }),
    "DOCUMENT_INVALID",
  );

  const participant = await services.participantService.register({
    name: "Participante Prueba",
    documentNumber: "1.234 567 890",
    dataPolicyAccepted: true,
  });
  assert.equal(participant.documentNumber, "1234567890");
  assert.equal(participant.dataPolicyVersion, "1.0");
  assert.ok(participant.dataPolicyAcceptedAt);
  await expectAppError(
    () => services.participantService.register({ name: "Duplicado", documentNumber: "1234567890", dataPolicyAccepted: true }),
    "DOCUMENT_DUPLICATE",
  );

  const game = await services.gameService.createSession(participant.id, {
    selectedCategories: [0, 1],
    questions: [{ t: "Pregunta de prueba", a: true }],
  });
  await services.gameService.saveProgress(game.id, { questionIndex: 0, score: 1 });
  const finished = await services.gameService.finishGame(game.id, {
    score: 1,
    correctAnswers: 1,
    incorrectAnswers: 0,
    categories: ["Categoría de prueba"],
  });
  const finishedAgain = await services.gameService.finishGame(game.id, { score: 0, correctAnswers: 0, incorrectAnswers: 1 });
  assert.equal(finishedAgain.id, finished.id);
  assert.equal(finishedAgain.score, 1);

  await expectAppError(
    () => services.surveyService.saveSurvey({ participantId: participant.id, gameSessionId: game.id, rating: 1, improvementComment: "   " }),
    "COMMENT_REQUIRED",
  );
  const survey = await services.surveyService.saveSurvey({
    participantId: participant.id,
    gameSessionId: game.id,
    rating: 5,
    improvementComment: "",
  });
  assert.equal(survey.rating, 5);
  await expectAppError(
    () => services.surveyService.saveSurvey({ participantId: participant.id, gameSessionId: game.id, rating: 5, improvementComment: "" }),
    "SURVEY_DUPLICATE",
  );

  let results = await services.resultsService.getResults();
  const prize = results[0].prize;
  assert.equal(prize.status, "pending");
  const delivered = await services.prizeService.updatePrizeStatus(prize.id, "delivered");
  assert.equal(delivered.status, "delivered");
  assert.ok(delivered.deliveredAt);

  const formulaParticipant = await services.participantService.register({
    name: "=HYPERLINK ejemplo",
    documentNumber: "9876543210",
    dataPolicyAccepted: true,
  });
  assert.ok(formulaParticipant.id);
  const exported = await services.resultsService.exportResults();
  assert.match(exported.filename, /^resultados-quiz-/);
  assert.ok(exported.csv.startsWith("\uFEFF"));
  assert.ok(exported.csv.includes("'=HYPERLINK ejemplo"));
  assert.ok(!exported.csv.includes("1234567890"));

  results = await services.resultsService.getResults();
  assert.equal(results.length, 2);
  console.log("OK: 18 verificaciones de servicios completadas.");
}

run().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
