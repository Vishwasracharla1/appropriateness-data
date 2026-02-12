// // backend/cds-service/cds_engine.js
// const fs = require("fs");
// const { runGraph } = require("./graph_engine");
// const {
//   verifyAllergies,
//   verifyDrugInteractions,
//   verifyFormulary,
//   verifyContraindications,
//   verifyAgeWeightLabs
// } = require("./cds_rules");

// function runCDS(patientId, ocrFile) {
//   const data = JSON.parse(
//     fs.readFileSync("../clinical_master2.json", "utf8")
//   );

//   const patient = data.find(p => p.patient_id === patientId);
//   if (!patient) throw new Error("Patient not found");

//   const ocrText = fs.readFileSync(
//     `../ocr_results/${ocrFile}`,
//     "utf8"
//   );

//   const graph = runGraph(patientId);

//   return {
//     allergies_verified: verifyAllergies(patient, graph, ocrText),
//     drug_interactions_checked: verifyDrugInteractions(graph),
//     formulary_compliance: verifyFormulary(patient),
//     contraindications: verifyContraindications(patient, graph),
//     age_weight_labs_appropriate: verifyAgeWeightLabs(patient, graph)
//   };
// }

// module.exports = { runCDS };


const fs = require("fs");
const { runGraph } = require("./graph_engine");
const {
  verifyAllergies,
  verifyDrugInteractions,
  verifyFormulary,
  verifyContraindications,
  verifyAgeWeightLabs
} = require("./cds_rules");

function runCDS(patientId, ocrFile) {
  const data = JSON.parse(
    fs.readFileSync("../clinical_master2.json", "utf8")
  );

  const patient = data.find(p => p.patient_id === patientId);
  if (!patient) throw new Error("Patient not found");

  // OCR is OPTIONAL
  let ocrText = "";
  try {
    ocrText = fs.readFileSync(`../ocr_results/${ocrFile}`, "utf8");
  } catch (e) {
    console.log("No OCR file found → JSON-only mode");
  }

  const graph = runGraph(patientId);

  return {
    allergies_verified: verifyAllergies(patient, graph, ocrText),
    drug_interactions_checked: verifyDrugInteractions(graph),
    formulary_compliance: verifyFormulary(patient),
    contraindications: verifyContraindications(patient, graph),
    age_weight_labs_appropriate: verifyAgeWeightLabs(patient, graph)
  };
}

module.exports = { runCDS };
