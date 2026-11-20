(function (scope) {
  "use strict";

  const WAKE_RETRY_DELAY = 120;

  function buildMessage(type, payload) {
    if (payload === undefined || payload === null) return { type };
    if (typeof payload === "object" && !Array.isArray(payload)) return { ...payload, type };
    return { type, payload };
  }

  function coded(code) {
    const error = new Error(code);
    error.code = code;
    return error;
  }

  function isWakeFailure(message) {
    const text = String(message || "");
    return text.includes("Receiving end does not exist") ||
           text.includes("Could not establish connection") ||
           text.includes("message port closed");
  }

  function attempt(type, payload) {
    return new Promise((resolve, reject) => {
      if (typeof chrome === "undefined" || !chrome.runtime || !chrome.runtime.sendMessage) {
        reject(coded("messaging_unavailable"));
        return;
      }
      let settled = false;
      const finish = (fn, value) => {
        if (settled) return;
        settled = true;
        fn(value);
      };
      try {
        chrome.runtime.sendMessage(buildMessage(type, payload), (response) => {
          const failure = chrome.runtime.lastError;
          if (failure) {
            const error = coded("worker_unreachable");
            error.retryable = isWakeFailure(failure.message);
            finish(reject, error);
            return;
          }
          if (!response || typeof response !== "object") {
            finish(reject, coded("empty_response"));
            return;
          }
          if (response.ok !== true) {
            finish(reject, coded(response.error ? String(response.error) : "request_failed"));
            return;
          }
          finish(resolve, response.data);
        });
      } catch (error) {
        const wrapped = coded("messaging_unavailable");
        wrapped.retryable = isWakeFailure(error && error.message);
        finish(reject, wrapped);
      }
    });
  }

  function send(type, payload) {
    return attempt(type, payload).catch((error) => {
      if (!error || !error.retryable) throw error;
      return new Promise((resolve) => setTimeout(resolve, WAKE_RETRY_DELAY))
        .then(() => attempt(type, payload));
    });
  }

  scope.MaslyonProtocol = { send };
})(typeof globalThis !== "undefined" ? globalThis : self);
