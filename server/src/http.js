// The one response shape for every error.
export const fail = (status, code, message, field) => ({ status, body: { error: { code, message, ...(field && { field }) } } });
