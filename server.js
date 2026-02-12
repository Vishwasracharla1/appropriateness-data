// // // // // // // import express from "express";
// // // // // // // import multer from "multer";
// // // // // // // import { MongoClient, GridFSBucket } from "mongodb";

// // // // // // // const app = express();
// // // // // // // const upload = multer({ storage: multer.memoryStorage() });

// // // // // // // // 1. Connect to MongoDB
// // // // // // // const client = new MongoClient("mongodb://localhost:27017");
// // // // // // // await client.connect();

// // // // // // // const db = client.db("medical_app");
// // // // // // // const bucket = new GridFSBucket(db, { bucketName: "uploads" });

// // // // // // // // 2. Upload API
// // // // // // // app.post("/api/upload", upload.single("file"), async (req, res) => {
// // // // // // //   try {
// // // // // // //     const uploadStream = bucket.openUploadStream(
// // // // // // //       req.file.originalname,
// // // // // // //       {
// // // // // // //         metadata: {
// // // // // // //           uploadedAt: new Date(),
// // // // // // //           status: "UPLOADED"
// // // // // // //         }
// // // // // // //       }
// // // // // // //     );

// // // // // // //     uploadStream.end(req.file.buffer);

// // // // // // //     res.json({
// // // // // // //       message: "File stored in MongoDB",
// // // // // // //       fileId: uploadStream.id
// // // // // // //     });
// // // // // // //   } catch (err) {
// // // // // // //     res.status(500).json({ error: err.message });
// // // // // // //   }
// // // // // // // });

// // // // // // // // 3. Start server
// // // // // // // app.listen(3000, () => {
// // // // // // //   console.log("Backend running on http://localhost:3000");
// // // // // // // });


// // // // // // import express from "express";
// // // // // // import multer from "multer";
// // // // // // import Tesseract from "tesseract.js";
// // // // // // import fs from "fs";

// // // // // // const app = express();

// // // // // // // store uploaded files locally
// // // // // // const upload = multer({ dest: "uploads/" });

// // // // // // app.post("/upload", upload.single("file"), async (req, res) => {
// // // // // //   const filePath = req.file.path;

// // // // // //   // OCR
// // // // // //   const result = await Tesseract.recognize(filePath, "eng");

// // // // // //   // save OCR result locally
// // // // // //   fs.writeFileSync(
// // // // // //     'ocr_results/${req.file.filename}.txt',
// // // // // //     result.data.text
// // // // // //   );

// // // // // //   res.json({ message: "OCR done" });
// // // // // // });

// // // // // // app.listen(3000, () => {
// // // // // //   console.log("Server running on http://localhost:3000");
// // // // // // });


// // // // // import express from "express";
// // // // // import multer from "multer";
// // // // // import Tesseract from "tesseract.js";
// // // // // import fs from "fs";
// // // // // import path from "path";
// // // // // import pdf from "pdf-poppler";

// // // // // // ------------------ BASIC SETUP ------------------
// // // // // const app = express();
// // // // // const PORT = 3000;

// // // // // // make sure folders exist
// // // // // if (!fs.existsSync("uploads")) fs.mkdirSync("uploads");
// // // // // if (!fs.existsSync("ocr_results")) fs.mkdirSync("ocr_results");

// // // // // // multer config (store uploaded files locally)
// // // // // const upload = multer({ dest: "uploads/" });

// // // // // // ------------------ UPLOAD + OCR API ------------------
// // // // // app.post("/upload", upload.single("file"), async (req, res) => {
// // // // //   try {
// // // // //     if (!req.file) {
// // // // //       return res.status(400).json({ error: "No file uploaded" });
// // // // //     }

// // // // //     const filePath = req.file.path;
// // // // //     const originalName = req.file.originalname;
// // // // //     const ext = path.extname(originalName).toLowerCase();

// // // // //     console.log("File received:", originalName);

// // // // //     let ocrText = "";

// // // // //     // ------------------ PDF CASE ------------------
// // // // //     if (ext === ".pdf") {
// // // // //       console.log("PDF detected. Converting to images...");

// // // // //       const outputDir = uploads/${req.file.filename}_pages;
// // // // //       fs.mkdirSync(outputDir);

// // // // //       const options = {
// // // // //         format: "png",
// // // // //         out_dir: outputDir,
// // // // //         out_prefix: "page",
// // // // //         page: null
// // // // //       };

// // // // //       await pdf.convert(filePath, options);

// // // // //       const pages = fs.readdirSync(outputDir);

// // // // //       for (const page of pages) {
// // // // //         const imgPath = path.join(outputDir, page);
// // // // //         console.log("Running OCR on:", imgPath);

// // // // //         const result = await Tesseract.recognize(imgPath, "eng");
// // // // //         ocrText += result.data.text + "\n";
// // // // //       }

// // // // //     }
// // // // //     // ------------------ IMAGE CASE ------------------
// // // // //     else {
// // // // //       console.log("Image detected. Running OCR...");
// // // // //       const result = await Tesseract.recognize(filePath, "eng");
// // // // //       ocrText = result.data.text;
// // // // //     }

// // // // //     // save OCR result locally
// // // // //     const outputFile = ocr_results/${req.file.filename}.txt;
// // // // //     fs.writeFileSync(outputFile, ocrText);

// // // // //     console.log("OCR finished. Saved to:", outputFile);

// // // // //     res.json({
// // // // //       message: "OCR completed successfully",
// // // // //       outputFile: outputFile
// // // // //     });

// // // // //   } catch (err) {
// // // // //     console.error("ERROR:", err);
// // // // //     res.status(500).json({ error: err.message });
// // // // //   }
// // // // // });

// // // // // // ------------------ START SERVER ------------------
// // // // // app.listen(PORT, () => {  console.log('Server running on http://localhost:3000)'});






// // // // // const express = require("express");
// // // // // const multer = require("multer");
// // // // // const Tesseract = require("tesseract.js");
// // // // // const fs = require("fs");
// // // // // const path = require("path");
// // // // // const pdf = require("pdf-poppler");

// // // // // // ---------------- BASIC SETUP ----------------
// // // // // const app = express();
// // // // // const PORT = 3000;

// // // // // // ensure folders exist
// // // // // if (!fs.existsSync("uploads")) fs.mkdirSync("uploads");
// // // // // if (!fs.existsSync("ocr_results")) fs.mkdirSync("ocr_results");

// // // // // // multer config (store uploads locally)
// // // // // const upload = multer({ dest: "uploads/" });

// // // // // // ---------------- UPLOAD + OCR API ----------------
// // // // // app.post("/upload", upload.single("file"), async (req, res) => {
// // // // //   try {
// // // // //     if (!req.file) {
// // // // //       return res.status(400).json({ error: "No file uploaded" });
// // // // //     }

// // // // //     const filePath = req.file.path;
// // // // //     const originalName = req.file.originalname;
// // // // //     const ext = path.extname(originalName).toLowerCase();

// // // // //     console.log("File received:", originalName);

// // // // //     let ocrText = "";

// // // // //     // -------- PDF CASE --------
// // // // //     if (ext === ".pdf") {
// // // // //       console.log("PDF detected, converting to images...");

// // // // //       const outputDir = uploads/${req.file.filename}_pages;
// // // // //       fs.mkdirSync(outputDir);

// // // // //       const options = {
// // // // //         format: "png",
// // // // //         out_dir: outputDir,
// // // // //         out_prefix: "page",
// // // // //         page: null
// // // // //       };

// // // // //       await pdf.convert(filePath, options);

// // // // //       const pages = fs.readdirSync(outputDir);

// // // // //       for (const page of pages) {
// // // // //         const imgPath = path.join(outputDir, page);
// // // // //         console.log("Running OCR on:", imgPath);

// // // // //         const result = await Tesseract.recognize(imgPath, "eng");
// // // // //         ocrText += result.data.text + "\n";
// // // // //       }
// // // // //     }
// // // // //     // -------- IMAGE CASE --------
// // // // //     else {
// // // // //       console.log("Image detected, running OCR...");
// // // // //       const result = await Tesseract.recognize(filePath, "eng");
// // // // //       ocrText = result.data.text;
// // // // //     }

// // // // //     // save OCR result
// // // // //     const outputFile = ocr_results/${req.file.filename}.txt;
// // // // //     fs.writeFileSync(outputFile, ocrText);

// // // // //     console.log("OCR finished. Saved to:", outputFile);

// // // // //     res.json({
// // // // //       message: "OCR completed successfully",
// // // // //       outputFile: outputFile
// // // // //     });

// // // // //   } catch (err) {
// // // // //     console.error("ERROR:", err);
// // // // //     res.status(500).json({ error: err.message });
// // // // //   }
// // // // // });

// // // // // // ---------------- START SERVER ----------------
// // // // // app.listen(PORT, () => {
// // // // //   console.log('Server running on http://localhost:${PORT}');
// // // // // });



// // // // const express = require("express");
// // // // const multer = require("multer");
// // // // const Tesseract = require("tesseract.js");
// // // // const fs = require("fs");
// // // // const path = require("path");
// // // // const pdf = require("pdf-poppler");

// // // // // ---------------- BASIC SETUP ----------------
// // // // const app = express();
// // // // const PORT = 3000;

// // // // // ensure folders exist
// // // // if (!fs.existsSync("uploads")) fs.mkdirSync("uploads");
// // // // if (!fs.existsSync("ocr_results")) fs.mkdirSync("ocr_results");

// // // // // multer config (store uploads locally)
// // // // const upload = multer({ dest: "uploads/" });

// // // // // ---------------- UPLOAD + OCR API ----------------
// // // // app.post("/upload", upload.single("file"), async (req, res) => {
// // // //   try {
// // // //     if (!req.file) {
// // // //       return res.status(400).json({ error: "No file uploaded" });
// // // //     }

// // // //     const filePath = req.file.path;
// // // //     const originalName = req.file.originalname;
// // // //     const ext = path.extname(originalName).toLowerCase();

// // // //     console.log("File received:", originalName);

// // // //     let ocrText = "";

// // // //     // -------- PDF CASE --------
// // // //     if (ext === ".pdf") {
// // // //       console.log("PDF detected, converting to images...");

// // // //       const outputDir = `uploads/${req.file.filename}_pages`;
// // // //       fs.mkdirSync(outputDir);

// // // //       const options = {
// // // //         format: "png",
// // // //         out_dir: outputDir,
// // // //         out_prefix: "page",
// // // //         page: null
// // // //       };

// // // //       await pdf.convert(filePath, options);

// // // //       const pages = fs.readdirSync(outputDir);

// // // //       for (const page of pages) {
// // // //         const imgPath = path.join(outputDir, page);
// // // //         console.log("Running OCR on:", imgPath);

// // // //         const result = await Tesseract.recognize(imgPath, "eng");
// // // //         ocrText += result.data.text + "\n";
// // // //       }
// // // //     }
// // // //     // -------- IMAGE CASE --------
// // // //     else {
// // // //       console.log("Image detected, running OCR...");
// // // //       const result = await Tesseract.recognize(filePath, "eng");
// // // //       ocrText = result.data.text;
// // // //     }

// // // //     // save OCR result
// // // //     const outputFile = `ocr_results/${req.file.filename}.txt`;
// // // //     fs.writeFileSync(outputFile, ocrText);

// // // //     console.log("OCR finished. Saved to:", outputFile);

// // // //     res.json({
// // // //       message: "OCR completed successfully",
// // // //       outputFile: outputFile
// // // //     });

// // // //   } catch (err) {
// // // //     console.error("ERROR:", err);
// // // //     res.status(500).json({ error: err.message });
// // // //   }
// // // // });

// // // // // ---------------- START SERVER ----------------
// // // // app.listen(PORT, () => {
// // // //   console.log(`Server running on http://localhost:${PORT}`);
// // // // });
// // // // const { runRAG } = require("./rag");

// // // // app.post("/verify/:file", async (req, res) => {
// // // //   try {
// // // //     const filePath = `ocr_results/${req.params.file}`;
// // // //     const result = await runRAG(filePath);
// // // //     res.json(result);
// // // //   } catch (err) {
// // // //     res.status(500).json({ error: err.message });
// // // //   }
// // // // });
// // // // app.get("/cds/normalize/:patientId", async (req, res) => {
// // // //   const result = await runNormalize(req.params.patientId);
// // // //   res.json(result);
// // // // });
// // // // const { runNormalize } = require("./rag/normalize_engine");

// // // // app.get("/cds/normalize/:patientId", (req, res) => {
// // // //   try {
// // // //     const result = runNormalize(req.params.patientId);
// // // //     res.json(result);
// // // //   } catch (err) {
// // // //     res.status(500).json({ error: err.message });
// // // //   }
// // // // });
// // // // const { runGraph } = require("./rag/graph_engine");

// // // // app.get("/cds/graph/:patientId", (req, res) => {
// // // //   try {
// // // //     const result = runGraph(req.params.patientId);
// // // //     res.json(result);
// // // //   } catch (err) {
// // // //     res.status(500).json({ error: err.message });
// // // //   }
// // // // });


// // // const express = require("express");
// // // const multer = require("multer");
// // // const Tesseract = require("tesseract.js");
// // // const fs = require("fs");
// // // const path = require("path");
// // // const pdf = require("pdf-poppler");

// // // // ---- IMPORT YOUR ENGINES (TOP) ----
// // // const { runRAG } = require("./rag");
// // // const { runNormalize } = require("./rag/normalize_engine");
// // // const { runGraph } = require("./rag/graph_engine");

// // // // ---------------- BASIC SETUP ----------------
// // // const app = express();
// // // const PORT = 3000;

// // // // ensure folders exist
// // // if (!fs.existsSync("uploads")) fs.mkdirSync("uploads");
// // // if (!fs.existsSync("ocr_results")) fs.mkdirSync("ocr_results");

// // // // multer config (store uploads locally)
// // // const upload = multer({ dest: "uploads/" });

// // // // ---------------- ROOT (OPTIONAL) ----------------
// // // app.get("/", (req, res) => {
// // //   res.send("Backend running");
// // // });

// // // // ---------------- UPLOAD + OCR API ----------------
// // // app.post("/upload", upload.single("file"), async (req, res) => {
// // //   try {
// // //     if (!req.file) {
// // //       return res.status(400).json({ error: "No file uploaded" });
// // //     }

// // //     const filePath = req.file.path;
// // //     const originalName = req.file.originalname;
// // //     const ext = path.extname(originalName).toLowerCase();

// // //     console.log("File received:", originalName);

// // //     let ocrText = "";

// // //     // -------- PDF CASE --------
// // //     if (ext === ".pdf") {
// // //       console.log("PDF detected, converting to images...");

// // //       const outputDir = `uploads/${req.file.filename}_pages`;
// // //       fs.mkdirSync(outputDir);

// // //       const options = {
// // //         format: "png",
// // //         out_dir: outputDir,
// // //         out_prefix: "page",
// // //         page: null
// // //       };

// // //       await pdf.convert(filePath, options);

// // //       const pages = fs.readdirSync(outputDir);

// // //       for (const page of pages) {
// // //         const imgPath = path.join(outputDir, page);
// // //         console.log("Running OCR on:", imgPath);

// // //         const result = await Tesseract.recognize(imgPath, "eng");
// // //         ocrText += result.data.text + "\n";
// // //       }
// // //     }
// // //     // -------- IMAGE CASE --------
// // //     else {
// // //       console.log("Image detected, running OCR...");
// // //       const result = await Tesseract.recognize(filePath, "eng");
// // //       ocrText = result.data.text;
// // //     }

// // //     // save OCR result
// // //     const outputFile = `ocr_results/${req.file.filename}.txt`;
// // //     fs.writeFileSync(outputFile, ocrText);

// // //     console.log("OCR finished. Saved to:", outputFile);

// // //     res.json({
// // //       message: "OCR completed successfully",
// // //       outputFile: outputFile
// // //     });

// // //   } catch (err) {
// // //     console.error("ERROR:", err);
// // //     res.status(500).json({ error: err.message });
// // //   }
// // // });

// // // // ---------------- AI VERIFICATION ----------------
// // // app.get("/cds/verify/:file", async (req, res) => {
// // //   try {
// // //     const filePath = `ocr_results/${req.params.file}`;
// // //     const result = await runRAG(filePath);
// // //     res.json(result);
// // //   } catch (err) {
// // //     res.status(500).json({ error: err.message });
// // //   }
// // // });

// // // // ---------------- NORMALIZE (UI JSON) ----------------
// // // app.get("/cds/normalize/:patientId", (req, res) => {
// // //   try {
// // //     const result = runNormalize(req.params.patientId);
// // //     res.json(result);
// // //   } catch (err) {
// // //     res.status(500).json({ error: err.message });
// // //   }
// // // });

// // // // ---------------- KNOWLEDGE GRAPH ----------------
// // // app.get("/cds/graph/:patientId", (req, res) => {
// // //   try {
// // //     const result = runGraph(req.params.patientId);
// // //     res.json(result);
// // //   } catch (err) {
// // //     res.status(500).json({ error: err.message });
// // //   }
// // // });

// // // // ---------------- START SERVER (ALWAYS LAST) ----------------
// // // app.listen(PORT, () => {
// // //   console.log(`Server running on http://localhost:${PORT}`);
// // // });
// // const express = require("express");
// // const app = express();
// // const PORT = 3000;
// // console.log("RUNNING FILE:", __filename);

// // console.log("### THIS IS THE REAL SERVER.JS ###");

// // app.get("/", (req, res) => {
// //   res.send("Backend running");
// // });

// // app.get("/cds/normalize/:id", (req, res) => {
// //   res.json({ ok: true, route: "normalize", id: req.params.id });
// // });

// // app.get("/cds/graph/:id", (req, res) => {
// //   res.json({ ok: true, route: "graph", id: req.params.id });
// // });

// // app.listen(PORT, () => {
// //   console.log("Server running on http://localhost:" + PORT);
// // });
// // app.get("/", (req, res) => {
// //   res.send("Backend running OK");
// // });

// const express = require("express");
// const multer = require("multer");
// const Tesseract = require("tesseract.js");
// const fs = require("fs");
// const path = require("path");
// const pdf = require("pdf-poppler");

// // ---- IMPORT ENGINES (TOP, ALWAYS) ----
// const { runRAG } = require("./rag");
// const { runNormalize } = require("./rag/normalize_engine");
// const { runGraph } = require("./rag/graph_engine");

// // ---------------- BASIC SETUP ----------------
// const app = express();
// const PORT = 3000;

// console.log("RUNNING FILE:", __filename);

// // ensure folders exist
// if (!fs.existsSync("uploads")) fs.mkdirSync("uploads");
// if (!fs.existsSync("ocr_results")) fs.mkdirSync("ocr_results");

// // multer config
// const upload = multer({ dest: "uploads/" });

// // ---------------- ROOT ----------------
// app.get("/", (req, res) => {
//   res.send("Backend running OK");
// });

// // ---------------- UPLOAD + OCR ----------------
// app.post("/upload", upload.single("file"), async (req, res) => {
//   try {
//     if (!req.file) {
//       return res.status(400).json({ error: "No file uploaded" });
//     }

//     const filePath = req.file.path;
//     const originalName = req.file.originalname;
//     const ext = path.extname(originalName).toLowerCase();

//     console.log("File received:", originalName);

//     let ocrText = "";

//     if (ext === ".pdf") {
//       const outputDir = `uploads/${req.file.filename}_pages`;
//       fs.mkdirSync(outputDir);

//       const options = {
//         format: "png",
//         out_dir: outputDir,
//         out_prefix: "page",
//         page: null
//       };

//       await pdf.convert(filePath, options);
//       const pages = fs.readdirSync(outputDir);

//       for (const page of pages) {
//         const imgPath = path.join(outputDir, page);
//         const result = await Tesseract.recognize(imgPath, "eng");
//         ocrText += result.data.text + "\n";
//       }
//     } else {
//       const result = await Tesseract.recognize(filePath, "eng");
//       ocrText = result.data.text;
//     }

//     const outputFile = `ocr_results/${req.file.filename}.txt`;
//     fs.writeFileSync(outputFile, ocrText);

//     res.json({
//       message: "OCR completed",
//       outputFile
//     });

//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ error: err.message });
//   }
// });

// // ---------------- AI VERIFICATION ----------------
// app.get("/cds/verify/:file", async (req, res) => {
//   try {
//     const filePath = `ocr_results/${req.params.file}`;
//     const result = await runRAG(filePath);
//     res.json(result);
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// });

// // ---------------- NORMALIZE ----------------
// app.get("/cds/normalize/:patientId", (req, res) => {
//   try {
//     const result = runNormalize(req.params.patientId);
//     res.json(result);
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// });

// // ---------------- GRAPH ----------------
// app.get("/cds/graph/:patientId", (req, res) => {
//   try {
//     const result = runGraph(req.params.patientId);
//     res.json(result);
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// });

// // ---------------- START SERVER (LAST LINE) ----------------
// app.listen(PORT, () => {
//   console.log(`Server running on http://localhost:${PORT}`);
// });
// backend/ocr-service/server.js
const express = require("express");
const multer = require("multer");
const Tesseract = require("tesseract.js");
const fs = require("fs");
const path = require("path");
const pdf = require("pdf-poppler");

const app = express();
const PORT = 3000;

// ensure folders exist
if (!fs.existsSync("uploads")) fs.mkdirSync("uploads");
if (!fs.existsSync("ocr_results")) fs.mkdirSync("ocr_results");

// multer config
const upload = multer({ dest: "uploads/" });

app.get("/", (req, res) => {
  res.send("OCR Service running");
});

// -------- UPLOAD + OCR --------
app.post("/upload", upload.single("file"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: "No file uploaded" });
    }

    const filePath = req.file.path;
    const originalName = req.file.originalname;
    const ext = path.extname(originalName).toLowerCase();

    let ocrText = "";

    if (ext === ".pdf") {
      const outputDir = `uploads/${req.file.filename}_pages`;
      fs.mkdirSync(outputDir);

      const options = {
        format: "png",
        out_dir: outputDir,
        out_prefix: "page",
        page: null
      };

      await pdf.convert(filePath, options);
      const pages = fs.readdirSync(outputDir);

      for (const page of pages) {
        const imgPath = path.join(outputDir, page);
        const result = await Tesseract.recognize(imgPath, "eng");
        ocrText += result.data.text + "\n";
      }
    } else {
      const result = await Tesseract.recognize(filePath, "eng");
      ocrText = result.data.text;
    }

    const outputFile = `ocr_results/${req.file.filename}.txt`;
    fs.writeFileSync(outputFile, ocrText);

    res.json({
      message: "OCR completed",
      outputFile
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

app.listen(PORT, () => {
  console.log(`OCR Service running on http://localhost:${PORT}`);
});
