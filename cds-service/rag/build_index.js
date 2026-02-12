const fs = require("fs");
const path = require("path");
const axios = require("axios");

const OCR_DIR = "ocr_results";
const KB_FILE = "clinical_master2.json";
const OUTPUT = "vector_store.json";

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

function chunk(text, size = 400) {
  const words = text.split(" ");
  const chunks = [];
  for (let i = 0; i < words.length; i += size) {
    chunks.push(words.slice(i, i + size).join(" "));
  }
  return chunks;
}

async function run() {
  const store = [];

  // 1. OCR FILES
  const ocrFiles = fs.readdirSync(OCR_DIR);
  for (const file of ocrFiles) {
    const text = fs.readFileSync(path.join(OCR_DIR, file), "utf8");
    const chunks = chunk(text);

    for (const c of chunks) {
      const emb = await embed(c);
      store.push({
        source: file,
        type: "ocr",
        text: c,
        embedding: emb
      });
    }
  }

  // 2. CLINICAL JSON
  const kb = fs.readFileSync(KB_FILE, "utf8");
  const kbChunks = chunk(kb);

  for (const c of kbChunks) {
    const emb = await embed(c);
    store.push({
      source: "clinical_master2.json",
      type: "kb",
      text: c,
      embedding: emb
    });
  }

  fs.writeFileSync(OUTPUT, JSON.stringify(store, null, 2));
  console.log("Vector index built:", store.length, "chunks");
}

run();
