export function validateRpcUrl(value) {
  if (typeof value !== "string" || value.length === 0 || value.trim().length === 0) {
    throw new Error("RPC_URL is required; refusing to deploy against the implicit localhost fallback.");
  }
  if (/\\s/.test(value)) {
    throw new Error("RPC_URL must not contain whitespace.");
  }

  let parsed;
  try {
    parsed = new URL(value);
  } catch {
    throw new Error("RPC_URL must be a valid absolute HTTP(S) URL.");
  }

  if (!["http:", "https:"].includes(parsed.protocol) || !parsed.hostname) {
    throw new Error("RPC_URL must use HTTP(S) and include a hostname.");
  }
  if (parsed.username || parsed.password) {
    throw new Error("RPC_URL must not embed credentials.");
  }
  if (parsed.hash) {
    throw new Error("RPC_URL must not contain a fragment.");
  }
  if (parsed.port && (Number(parsed.port) < 1 || Number(parsed.port) > 65535)) {
    throw new Error("RPC_URL port must be between 1 and 65535.");
  }
  return value;
}
