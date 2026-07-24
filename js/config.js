(function configureApplication(global) {
  "use strict";

  const DATA_POLICY_TEXT = "La Agencia Nacional de Defensa Jurídica del Estado informa que el número de su documento de identidad será tratado únicamente para su identificación como participante de la actividad, de conformidad con la Ley 1581 de 2012.";

  global.APP_CONFIG = Object.freeze({
    dataSource: "local",
    apiBaseUrl: "/api",
    dataPolicy: Object.freeze({
      version: "1.0",
      text: DATA_POLICY_TEXT,
    }),
    storage: Object.freeze({
      prefix: "djeQuiz:v1",
      legacyRegistrations: "djeFair3_regs",
      legacyScores: "djeFair3_scores",
      legacyMusic: "djeFair3_musicEnabled",
    }),
  });
}(window));
