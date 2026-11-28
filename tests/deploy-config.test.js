import test from "node:test";
import assert from "node:assert/strict";
import { validateRpcUrl } from "../scripts/deploy-config.js";

test("accepts absolute HTTP and HTTPS RPC endpoints", () => {
  assert.equal(validateRpcUrl("https://rpc.example"), "https://rpc.example");
  assert.equal(validateRpcUrl("http://127.0.0.1:8545/rpc"), "http://127.0.0.1:8545/rpc");
  assert.equal(validateRpcUrl("https://[::1]:8545"), "https://[::1]:8545");
});

test("rejects missing, malformed, or unsupported RPC endpoints", () => {
  for (const value of [undefined, "", "   ", "not-a-url", "file:///tmp/rpc", "ftp://rpc.example", "https://[broken"]) {
    assert.throws(() => validateRpcUrl(value), /RPC_URL/);
  }
});

test("rejects credentials, fragments, whitespace, and invalid ports", () => {
  for (const value of [
    "https://user:secret@rpc.example",
    "https://rpc.example/path#fragment",
    "https://bad host/rpc",
    "https://rpc.example/path with space",
    "https://rpc.example/?token=bad value",
    "https://rpc.example:0",
    "https://rpc.example:65536",
  ]) {
    assert.throws(() => validateRpcUrl(value), /RPC_URL/);
  }
});
