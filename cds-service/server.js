// // // // // cds-service/server.js
// // // // const express = require("express");
// // // // const app = express();
// // // // const PORT = 4000;

// // // // console.log("CDS SERVICE RUNNING");

// // // // app.get("/", (req, res) => {
// // // //   res.send("CDS Service OK");
// // // // });

// // // // app.get("/cds/normalize/:id", (req, res) => {
// // // //   res.json({
// // // //     ok: true,
// // // //     route: "normalize",
// // // //     patientId: req.params.id
// // // //   });
// // // // });

// // // // app.get("/cds/graph/:id", (req, res) => {
// // // //   res.json({
// // // //     ok: true,
// // // //     route: "graph",
// // // //     patientId: req.params.id
// // // //   });
// // // // });

// // // // app.listen(PORT, () => {
// // // //   console.log(`CDS Service running on http://localhost:${PORT}`);
// // // // });
// // // // const { runNormalize } = require("./normalize_engine");

// // // // app.get("/cds/normalize/:id", (req, res) => {
// // // //   const result = runNormalize(req.params.id);
// // // //   res.json(result);
// // // // });




// // // // backend/cds-service/server.js
// // // const express = require("express");
// // // const app = express();
// // // const PORT = 4000;

// // // // import engines
// // // const { runNormalize } = require("./normalize_engine");
// // // const { runGraph } = require("./graph_engine");
// // // const { runRAG } = require("./rag");   // your existing rag/index.js

// // // console.log("CDS SERVICE RUNNING:", __filename);

// // // app.get("/", (req, res) => {
// // //   res.send("CDS Service running");
// // // });

// // // // -------- NORMALIZE --------
// // // app.get("/cds/normalize/:patientId", (req, res) => {
// // //   try {
// // //     const result = runNormalize(req.params.patientId);
// // //     res.json(result);
// // //   } catch (err) {
// // //     res.status(500).json({ error: err.message });
// // //   }
// // // });

// // // // -------- KNOWLEDGE GRAPH --------
// // // app.get("/cds/graph/:patientId", (req, res) => {
// // //   try {
// // //     const result = runGraph(req.params.patientId);
// // //     res.json(result);
// // //   } catch (err) {
// // //     res.status(500).json({ error: err.message });
// // //   }
// // // });

// // // // -------- AI VERIFICATION (RAG) --------
// // // app.get("/cds/verify/:file", async (req, res) => {
// // //   try {
// // //     const result = await runRAG(req.params.file);
// // //     res.json(result);
// // //   } catch (err) {
// // //     res.status(500).json({ error: err.message });
// // //   }
// // // });

// // // app.listen(PORT, () => {
// // //   console.log(`CDS Service running on http://localhost:${PORT}`);
// // // });



// // // backend/cds-service/server.js
// // const express = require("express");
// // const app = express();
// // const PORT = 4000;

// // const { runNormalize } = require("./normalize_engine");
// // const { runGraph } = require("./graph_engine");
// // const { runRAG } = require("./rag");

// // console.log("CDS SERVICE RUNNING:", __filename);

// // app.get("/", (req, res) => {
// //   res.send("CDS Service running");
// // });

// // app.get("/cds/normalize/:patientId", (req, res) => {
// //   try {
// //     const result = runNormalize(req.params.patientId);
// //     res.json(result);
// //   } catch (err) {
// //     res.status(500).json({ error: err.message });
// //   }
// // });

// // app.get("/cds/graph/:patientId", (req, res) => {
// //   try {
// //     const result = runGraph(req.params.patientId);
// //     res.json(result);
// //   } catch (err) {
// //     res.status(500).json({ error: err.message });
// //   }
// // });

// // app.get("/cds/verify/:file", async (req, res) => {
// //   try {
// //     const result = await runRAG(req.params.file);
// //     res.json(result);
// //   } catch (err) {
// //     res.status(500).json({ error: err.message });
// //   }
// // });

// // app.listen(PORT, () => {
// //   console.log(`CDS Service running on http://localhost:${PORT}`);
// // });



// // backend/cds-service/server.js
// const express = require("express");
// const app = express();
// const PORT = 4000;

// // ---- IMPORT ENGINES ----
// const { runNormalize } = require("./normalize_engine");
// const { runGraph } = require("./graph_engine");
// const { runCDS } = require("./cds_engine");

// console.log("CDS SERVICE RUNNING FILE:", __filename);

// // ---------------- ROOT ----------------
// app.get("/", (req, res) => {
//   res.send("CDS Service running OK");
// });

// // ---------------- NORMALIZE (UI JSON) ----------------
// app.get("/cds/normalize/:patientId", (req, res) => {
//   try {
//     const result = runNormalize(req.params.patientId);
//     res.json(result);
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ error: err.message });
//   }
// });

// // ---------------- KNOWLEDGE GRAPH ----------------
// app.get("/cds/graph/:patientId", (req, res) => {
//   try {
//     const result = runGraph(req.params.patientId);
//     res.json(result);
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ error: err.message });
//   }
// });

// // ---------------- CLINICAL VERIFICATION ----------------
// // Uses: JSON + Graph + OCR
// app.get("/cds/verify/:patientId/:ocrFile", (req, res) => {
//   try {
//     const { patientId, ocrFile } = req.params;
//     const result = runCDS(patientId, ocrFile);
//     res.json(result);
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ error: err.message });
//   }
// });

// // ---------------- START SERVER (LAST) ----------------
// app.listen(PORT, () => {
//   console.log(`CDS Service running on http://localhost:${PORT}`);
// });
// backend/cds-service/server.js


const express = require("express");
const app = express();
const PORT = 4000;

const { runNormalize } = require("./normalize_engine");
const { runGraph } = require("./graph_engine");
const { runCDS } = require("./cds_engine");

console.log("CDS SERVICE RUNNING FILE:", __filename);

app.get("/", (req, res) => {
  res.send("CDS Service running OK");
});

// ---------- NORMALIZE ----------
app.get("/cds/normalize/:patientId", (req, res) => {
  try {
    const result = runNormalize(req.params.patientId);
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ---------- GRAPH ----------
app.get("/cds/graph/:patientId", (req, res) => {
  try {
    const result = runGraph(req.params.patientId);
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ---------- VERIFY (AUTO MODE) ----------
// This is the one YOU want
app.get("/cds/verify/:patientId", (req, res) => {
  try {
    const result = runCDS(req.params.patientId, null);
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ---------- VERIFY (WITH FILE) ----------
app.get("/cds/verify/:patientId/:ocrFile", (req, res) => {
  try {
    const { patientId, ocrFile } = req.params;
    const result = runCDS(patientId, ocrFile);
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(PORT, () => {
  console.log(`CDS Service running on http://localhost:${PORT}`);
});
