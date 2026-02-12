// rag/graph_engine.js
const fs = require("fs");

function runGraph(patientId) {
  const data = JSON.parse(
    fs.readFileSync("clinical_master2.json", "utf8")
  );

  const patient = data.find(p => p.patient_id === patientId);
  if (!patient) throw new Error("Patient not found");

  const nodes = [];
  const edges = [];

  nodes.push({ id: patient.patient_id, type: "Patient" });

  // Diagnosis
  if (patient.icd10_code) {
    nodes.push({
      id: patient.icd10_code,
      type: "Diagnosis",
      label: patient.diagnosis_description
    });
    edges.push({
      from: patient.patient_id,
      to: patient.icd10_code,
      relation: "HAS_DIAGNOSIS"
    });
  }

  // Drugs
  (patient.medication_instruction || []).forEach(order => {
    (order.medicines || []).forEach(m => {
      nodes.push({
        id: m.medicine_name,
        type: "Drug"
      });
      edges.push({
        from: patient.patient_id,
        to: m.medicine_name,
        relation: "TAKES"
      });
    });
  });

  // Allergies
  (patient.allergies || []).forEach(a => {
    nodes.push({
      id: a.allergen_name,
      type: "Allergy"
    });
    edges.push({
      from: patient.patient_id,
      to: a.allergen_name,
      relation: "ALLERGIC_TO"
    });
  });

  return { nodes, edges };
}

module.exports = { runGraph };
