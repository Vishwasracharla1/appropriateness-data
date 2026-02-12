const { embed } = require("./embedder");

function cosine(a, b) {
  return a.reduce((sum, v, i) => sum + v * b[i], 0);
}

async function retrieve(chunks, kbText) {
  const kbEmbedding = await embed(kbText);

  const scored = [];
  for (const c of chunks) {
    const emb = await embed(c);
    const score = cosine(emb, kbEmbedding);
    scored.push({ text: c, score });
  }

  return scored.sort((a,b)=>b.score-a.score).slice(0,3);
}

module.exports = { retrieve };
