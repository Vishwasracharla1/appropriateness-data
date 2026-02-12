const axios = require("axios");

async function embed(text) {
  const res = await axios.post(
    "http://ollama-sales.mobiusdtaas.ai/api/embeddings",
    {
      model: "nomic-embed-text",
      prompt: text
    }
  );
  return res.data.embedding;
}

module.exports = { embed };
