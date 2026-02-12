// // rag/graph_engine.js
// const fs = require("fs");

// function runGraph(patientId) {
//   const data = JSON.parse(
//     fs.readFileSync("clinical_master2.json", "utf8")
//   );

//   const patient = data.find(p => p.patient_id === patientId);
//   if (!patient) throw new Error("Patient not found");

//   const nodes = [];
//   const edges = [];

//   nodes.push({ id: patient.patient_id, type: "Patient" });

//   // Diagnosis
//   if (patient.icd10_code) {
//     nodes.push({
//       id: patient.icd10_code,
//       type: "Diagnosis",
//       label: patient.diagnosis_description
//     });
//     edges.push({
//       from: patient.patient_id,
//       to: patient.icd10_code,
//       relation: "HAS_DIAGNOSIS"
//     });
//   }

//   // Drugs
//   (patient.medication_instruction || []).forEach(order => {
//     (order.medicines || []).forEach(m => {
//       nodes.push({
//         id: m.medicine_name,
//         type: "Drug"
//       });
//       edges.push({
//         from: patient.patient_id,
//         to: m.medicine_name,
//         relation: "TAKES"
//       });
//     });
//   });

//   // Allergies
//   (patient.allergies || []).forEach(a => {
//     nodes.push({
//       id: a.allergen_name,
//       type: "Allergy"
//     });
//     edges.push({
//       from: patient.patient_id,
//       to: a.allergen_name,
//       relation: "ALLERGIC_TO"
//     });
//   });

//   return { nodes, edges };
// }

// module.exports = { runGraph };



// cds-service/graph_engine.js
const fs = require("fs");

function runGraph(patientId) {
  const data = JSON.parse(
    fs.readFileSync("clinical_master2.json", "utf8")
  );

  const patient = data.find(p => p.patient_id === patientId);
  if (!patient) throw new Error("Patient not found");

  const nodes = [];
  const edges = [];

  const pid = `PAT:${patient.patient_id}`;

  // ---- Patient Node ----
  nodes.push({
    id: pid,
    type: "Patient",
    label: patient.name
  });

  // ---- Encounter ----
  const encId = `ENC:${patient.encounter_id}`;
  nodes.push({
    id: encId,
    type: "Encounter",
    label: patient.encounter_id
  });

  edges.push({
    source: pid,
    target: encId,
    type: "HAS_ENCOUNTER"
  });

  // ---- Diagnosis ----
  if (patient.icd10_code) {
    const dxId = `DX:${patient.icd10_code}`;
    nodes.push({
      id: dxId,
      type: "Diagnosis",
      label: patient.diagnosis_description
    });

    edges.push({
      source: encId,
      target: dxId,
      type: "HAS_DIAGNOSIS"
    });
  }

  // ---- Provider ----
  if (patient.managing_responsible_physician_id) {
    const provId = `PRV:${patient.managing_responsible_physician_id}`;
    nodes.push({
      id: provId,
      type: "Provider"
    });

    edges.push({
      source: encId,
      target: provId,
      type: "MANAGED_BY"
    });
  }

  // ---- Care Goal ----
  if (patient.care_goal) {
    const cgId = `CG:${patient.encounter_id}`;
    nodes.push({
      id: cgId,
      type: "CareGoal",
      label: patient.care_goal
    });

    edges.push({
      source: encId,
      target: cgId,
      type: "HAS_GOAL"
    });
  }

  // ---- Notes ----
  if (patient.note_content) {
    const noteId = `NOTE:${patient.encounter_id}`;
    nodes.push({
      id: noteId,
      type: "ClinicalNote",
      label: patient.note_type
    });

    edges.push({
      source: encId,
      target: noteId,
      type: "HAS_NOTE"
    });
  }

  // ---- Allergies ----
  (patient.allergies || []).forEach(a => {
    const aid = `ALL:${a.allergen_name}`;
    nodes.push({
      id: aid,
      type: "Allergy",
      label: a.allergen_name
    });

    edges.push({
      source: pid,
      target: aid,
      type: "ALLERGIC_TO"
    });
  });

  // ---- Medication Orders & Drugs ----
  (patient.medication_instruction || []).forEach(order => {
    const moId = `MEDORD:${order.medication_order_id}`;

    nodes.push({
      id: moId,
      type: "MedicationOrder"
    });

    edges.push({
      source: encId,
      target: moId,
      type: "HAS_MED_ORDER"
    });

    (order.medicines || []).forEach(m => {
      const mid = `MED:${m.medicine_name}`;

      nodes.push({
        id: mid,
        type: "Medicine",
        label: m.medicine_name
      });

      edges.push({
        source: moId,
        target: mid,
        type: "CONTAINS"
      });

      // dose node
      const doseId = `DOSE:${m.medicine_name}`;
      nodes.push({
        id: doseId,
        type: "Dose",
        label: `${m.dose} ${m.frequency}`
      });

      edges.push({
        source: mid,
        target: doseId,
        type: "HAS_DOSE"
      });
    });
  });

  // ---- Vitals ----
  (patient.vitals || []).forEach((v, idx) => {
    const vid = `VITAL:${idx}`;
    nodes.push({
      id: vid,
      type: "Vital",
      label: JSON.stringify(v)
    });

    edges.push({
      source: encId,
      target: vid,
      type: "HAS_VITAL"
    });
  });

  // ---- Labs ----
  (patient.lab_results || []).forEach(lr => {
    const labId = `LABORD:${lr.investigation_order_id}`;
    nodes.push({
      id: labId,
      type: "LabOrder"
    });

    edges.push({
      source: encId,
      target: labId,
      type: "HAS_LAB_ORDER"
    });

    (lr.investigations || []).forEach(test => {
      const tid = `LAB:${test.test_name}`;
      nodes.push({
        id: tid,
        type: "LabTest",
        label: `${test.test_name}:${test.value}`
      });

      edges.push({
        source: labId,
        target: tid,
        type: "HAS_TEST"
      });
    });
  });

  return { nodes, edges };
}

module.exports = { runGraph };
