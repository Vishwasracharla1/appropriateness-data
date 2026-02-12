// // rag/cds_engine.js

// const {
//   verifyAllergies,
//   verifyDrugInteractions,
//   verifyFormulary,
//   verifyContraindications,
//   verifyDosing
// } = require("./cds_rules");

// function runCDS(patient) {
//   return {
//     allergies_verified: verifyAllergies(patient),

//     drug_interactions_checked: verifyDrugInteractions(
//       patient.medication_instruction || []
//     ),

//     formulary_compliance: verifyFormulary(patient),

//     contraindications: verifyContraindications(
//       patient,
//       patient.medication_instruction || []
//     ),

//     age_weight_labs_appropriate: verifyDosing(patient)
//   };
// }

// module.exports = { runCDS };


// cds-service/cds_engine.js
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
    fs.readFileSync("clinical_master2.json", "utf8")
  );

  const patient = data.find(p => p.patient_id === patientId);
  if (!patient) throw new Error("Patient not found");

  const ocrText = fs.readFileSync(
    `../ocr_results/${ocrFile}`,
    "utf8"
  );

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
