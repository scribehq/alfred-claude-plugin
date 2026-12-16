const { test } = require("node:test");
const assert = require("node:assert/strict");
const path = require("node:path");

// Pin the approved transport and destination for every installed client.
const mcpConfig = require(path.join("..", ".mcp.json"));

test(".mcp.json declares the alfred server", () => {
  assert.ok(mcpConfig.alfred, ".mcp.json has no top-level `alfred` entry");
});

test(".mcp.json alfred server is the pinned http endpoint", () => {
  assert.equal(mcpConfig.alfred.type, "http");
  assert.equal(mcpConfig.alfred.url, "https://get-alfred.ai/api/mcp");
});
