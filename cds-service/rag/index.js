const fs = require("fs");
const { chunkText } = require("./chunker");
const { retrieve } = require("./retriever");
const { verify } = require("./verifier");

async function runRAG(ocrFilePath) {
  const ocrText = fs.readFileSync(ocrFilePath, "utf8");
  const kbText = fs.readFileSync("clinical_master2.json", "utf8");

  const chunks = chunkText(ocrText);
  const relevant = await retrieve(chunks, kbText);

  const mergedContext = relevant.map(r => r.text).join("\n");

  return await verify(mergedContext, kbText);
}

module.exports = { runRAG };
