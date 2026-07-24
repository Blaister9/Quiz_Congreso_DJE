(function exposeApiAdapter(global) {
  "use strict";

  const baseUrl = global.APP_CONFIG.apiBaseUrl.replace(/\/$/, "");

  async function request(path, options = {}) {
    const { responseType = "json", ...fetchOptions } = options;
    const response = await fetch(`${baseUrl}${path}`, {
      ...fetchOptions,
      headers: { "Content-Type": "application/json", ...fetchOptions.headers },
      credentials: "same-origin",
    });
    if (!response.ok) {
      const error = new Error("La operación no pudo completarse.");
      error.status = response.status;
      throw error;
    }
    if (response.status === 204) return null;
    if (responseType === "text") {
      return { data: await response.text(), contentDisposition: response.headers.get("content-disposition") };
    }
    return response.json();
  }

  global.ApiDataAdapter = Object.freeze({
    init: async () => undefined,
    registerParticipant: (data) => request("/participants", { method: "POST", body: JSON.stringify(data) }),
    findParticipant: (lookup) => request("/participant-lookups", { method: "POST", body: JSON.stringify({ lookup }) }),
    getParticipants: () => request("/admin/participants"),
    createGameSession: (data) => request("/game-sessions", { method: "POST", body: JSON.stringify(data) }),
    saveGameProgress: (id, data) => request(`/game-sessions/${encodeURIComponent(id)}/progress`, { method: "PATCH", body: JSON.stringify(data) }),
    finishGame: (id, data) => request(`/game-sessions/${encodeURIComponent(id)}/finish`, { method: "POST", body: JSON.stringify(data) }),
    saveSurvey: (data) => request("/surveys", { method: "POST", body: JSON.stringify(data) }),
    getResults: () => request("/admin/results"),
    updatePrize: (id, data) => request(`/admin/prizes/${encodeURIComponent(id)}`, { method: "PATCH", body: JSON.stringify(data) }),
    exportResults: () => request("/admin/export", { responseType: "text", headers: { Accept: "text/csv" } }),
  });
}(window));
