(function exposeUtilities(global) {
  "use strict";

  function normalizeName(value) {
    return String(value || "")
      .trim()
      .replace(/\s+/g, " ")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
  }

  function normalizeDocument(value) {
    return String(value || "").trim().replace(/[.\s,\-_]/g, "");
  }

  function maskDocument(value) {
    const normalized = normalizeDocument(value);
    if (!normalized) return "—";
    const visible = normalized.slice(-4);
    return `${"*".repeat(Math.max(4, normalized.length - visible.length))}${visible}`;
  }

  function generateId(prefix) {
    const randomPart = global.crypto?.randomUUID
      ? global.crypto.randomUUID()
      : `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 12)}`;
    return `${prefix}-${randomPart}`;
  }

  function toIso(value = Date.now()) {
    return new Date(value).toISOString();
  }

  function formatDate(value) {
    if (!value) return "—";
    return new Intl.DateTimeFormat("es-CO", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    }).format(new Date(value));
  }

  function formatTime(value) {
    if (!value) return "—";
    return new Intl.DateTimeFormat("es-CO", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    }).format(new Date(value));
  }

  function formatDuration(totalSeconds) {
    if (!Number.isFinite(Number(totalSeconds))) return "—";
    const seconds = Math.max(0, Math.round(Number(totalSeconds)));
    const minutes = Math.floor(seconds / 60);
    const remainder = seconds % 60;
    return `${minutes}:${String(remainder).padStart(2, "0")}`;
  }

  function compareRanking(a, b) {
    return Number(b.score || 0) - Number(a.score || 0)
      || Number(a.totalTime ?? Number.MAX_SAFE_INTEGER) - Number(b.totalTime ?? Number.MAX_SAFE_INTEGER)
      || new Date(a.finishedAt || 8640000000000000) - new Date(b.finishedAt || 8640000000000000);
  }

  function protectCsvValue(value) {
    let text = value == null ? "" : String(value);
    if (/^[=+\-@]/.test(text)) text = `'${text}`;
    return `"${text.replace(/"/g, '""')}"`;
  }

  global.AppUtils = Object.freeze({
    normalizeName,
    normalizeDocument,
    maskDocument,
    generateId,
    toIso,
    formatDate,
    formatTime,
    formatDuration,
    compareRanking,
    protectCsvValue,
  });
}(window));
