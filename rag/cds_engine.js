// rag/cds_engine.js

const {
  verifyAllergies,
  verifyDrugInteractions,
  verifyFormulary,
  verifyContraindications,
  verifyDosing
} = require("./cds_rules");

function runCDS(patient) {
  return {
    allergies_verified: verifyAllergies(patient),

    drug_interactions_checked: verifyDrugInteractions(
      patient.medication_instruction || []
    ),

    formulary_compliance: verifyFormulary(patient),

    contraindications: verifyContraindications(
      patient,
      patient.medication_instruction || []
    ),

    age_weight_labs_appropriate: verifyDosing(patient)
  };
}

module.exports = { runCDS };
