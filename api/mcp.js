const { buildMcpHandler } = require("../mcp");

let handlerPromise;

module.exports = async function mcp(req, res) {
  if (!handlerPromise) {
    handlerPromise = buildMcpHandler().then(async (handler) => {
      const { toNodeHandler } = await import("@modelcontextprotocol/node");
      return toNodeHandler(handler);
    });
  }
  const nodeHandler = await handlerPromise;
  return nodeHandler(req, res, req.body);
};
