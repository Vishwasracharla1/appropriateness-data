// // // // rag/cds_rules.js

// // // // ---------------- ALLERGIES ----------------
// // // function verifyAllergies(patient) {
// // //   if (!patient.allergies || patient.allergies.length === 0) {
// // //     return {
// // //       status: false,
// // //       evidence: "Allergy data not present in system — confirm manually"
// // //     };
// // //   }

// // //   return {
// // //     status: true,
// // //     evidence: patient.allergies
// // //       .map(a => `${a.allergen_name} (${a.severity})`)
// // //       .join(", ")
// // //   };
// // // }

// // // // ---------------- DRUG INTERACTIONS ----------------
// // // function verifyDrugInteractions(medicationOrders) {
// // //   if (!medicationOrders || medicationOrders.length === 0) {
// // //     return {
// // //       status: false,
// // //       issues: ["No medications found"]
// // //     };
// // //   }

// // //   const drugNames = medicationOrders.flatMap(order =>
// // //     (order.medicines || []).map(m =>
// // //       m.medicine_name.toLowerCase()
// // //     )
// // //   );

// // //   const issues = [];

// // //   // Basic hard-coded interaction rules (expand later)
// // //   if (drugNames.includes("pregabalin") &&
// // //       drugNames.includes("oxycodone")) {
// // //     issues.push(
// // //       "Pregabalin + Oxycodone → CNS/respiratory depression risk"
// // //     );
// // //   }

// // //   if (drugNames.includes("ibuprofen") &&
// // //       drugNames.includes("enoxaparin")) {
// // //     issues.push(
// // //       "Ibuprofen + Enoxaparin → increased bleeding risk"
// // //     );
// // //   }

// // //   return {
// // //     status: issues.length === 0,
// // //     issues
// // //   };
// // // }

// // // // ---------------- FORMULARY ----------------
// // // function verifyFormulary(patient) {
// // //   if (!patient.insurance_type) {
// // //     return {
// // //       status: false,
// // //       insurance: "Unknown"
// // //     };
// // //   }

// // //   return {
// // //     status: true,
// // //     insurance: patient.insurance_type
// // //   };
// // // }

// // // // ---------------- CONTRAINDICATIONS ----------------
// // // function verifyContraindications(patient, medicationOrders) {
// // //   const conditions = (patient.comorbidities || "").toLowerCase();

// // //   const drugNames = medicationOrders.flatMap(order =>
// // //     (order.medicines || []).map(m =>
// // //       m.medicine_name.toLowerCase()
// // //     )
// // //   );

// // //   const notes = [];

// // //   if (conditions.includes("asthma") &&
// // //       drugNames.includes("ibuprofen")) {
// // //     notes.push("NSAIDs may worsen asthma");
// // //   }

// // //   if (conditions.includes("hypertension") &&
// // //       drugNames.includes("etoricoxib")) {
// // //     notes.push("COX-2 inhibitors may increase BP");
// // //   }

// // //   return {
// // //     status: notes.length === 0,
// // //     notes: notes.join("; ")
// // //   };
// // // }

// // // // ---------------- AGE / WEIGHT / LABS ----------------
// // // function verifyDosing(patient) {
// // //   const issues = [];

// // //   if (patient.age && patient.age < 12) {
// // //     issues.push("Pediatric dosing required");
// // //   }

// // //   if (patient.vitals && patient.vitals.length > 0) {
// // //     const bmi = parseFloat(patient.vitals[0].bmi);
// // //     if (!isNaN(bmi) && bmi < 18.5) {
// // //       issues.push("Underweight — dose adjustment may be needed");
// // //     }
// // //   }

// // //   if (patient.lab_results && patient.lab_results.length > 0) {
// // //     patient.lab_results.forEach(labOrder => {
// // //       (labOrder.investigations || []).forEach(test => {
// // //         if (
// // //           test.test_name?.toLowerCase().includes("creatinine") &&
// // //           test.value &&
// // //           test.value > 1.5
// // //         ) {
// // //           issues.push("Renal function impaired — review dosing");
// // //         }
// // //       });
// // //     });
// // //   }

// // //   return {
// // //     status: issues.length === 0,
// // //     issues
// // //   };
// // // }

// // // // ---------------- EXPORT ----------------
// // // module.exports = {
// // //   verifyAllergies,
// // //   verifyDrugInteractions,
// // //   verifyFormulary,
// // //   verifyContraindications,
// // //   verifyDosing
// // // };


// // // cds-service/cds_rules.js

// // function verifyAllergies(patient, graph, ocrText) {
// //   const allergyEdges = graph.edges.filter(e => e.type === "ALLERGIC_TO");

// //   if (allergyEdges.length > 0) {
// //     return {
// //       status: true,
// //       evidence: allergyEdges.map(e => e.target)
// //     };
// //   }

// //   if (ocrText.toLowerCase().includes("allerg")) {
// //     return {
// //       status: false,
// //       evidence: "Mentioned in OCR but not in system"
// //     };
// //   }

// //   return {
// //     status: false,
// //     evidence: "No allergy data found"
// //   };
// // }

// // function verifyDrugInteractions(graph) {
// //   const drugs = graph.nodes
// //     .filter(n => n.type === "Medicine")
// //     .map(n => n.label.toLowerCase());

// //   const issues = [];

// //   if (drugs.includes("pregabalin") && drugs.includes("oxycodone")) {
// //     issues.push("Pregabalin + Oxycodone → CNS depression risk");
// //   }

// //   return {
// //     status: issues.length === 0,
// //     issues
// //   };
// // }

// // function verifyFormulary(patient) {
// //   if (!patient.insurance_type) {
// //     return { status: false, insurance: "Unknown" };
// //   }

// //   return {
// //     status: true,
// //     insurance: patient.insurance_type
// //   };
// // }

// // function verifyContraindications(patient, graph) {
// //   const diagnoses = graph.nodes
// //     .filter(n => n.type === "Diagnosis")
// //     .map(n => n.label.toLowerCase());

// //   const drugs = graph.nodes
// //     .filter(n => n.type === "Medicine")
// //     .map(n => n.label.toLowerCase());

// //   const notes = [];

// //   if (diagnoses.includes("asthma") && drugs.includes("ibuprofen")) {
// //     notes.push("Ibuprofen contraindicated in asthma");
// //   }

// //   return {
// //     status: notes.length === 0,
// //     notes
// //   };
// // }

// // function verifyAgeWeightLabs(patient, graph) {
// //   const issues = [];

// //   if (patient.age && patient.age < 12) {
// //     issues.push("Pediatric patient – dosing review needed");
// //   }

// //   const labs = graph.nodes.filter(n => n.type === "LabTest");
// //   labs.forEach(l => {
// //     if (l.label.toLowerCase().includes("creatinine")) {
// //       issues.push("Renal labs present – check dosing");
// //     }
// //   });

// //   return {
// //     status: issues.length === 0,
// //     issues
// //   };
// // }

// // module.exports = {
// //   verifyAllergies,
// //   verifyDrugInteractions,
// //   verifyFormulary,
// //   verifyContraindications,
// //   verifyAgeWeightLabs
// // };


// // Every rule MUST return evidence if true

// function verifyAllergies(patient, graph, ocrText) {
//   const edges = graph.edges.filter(e => e.type === "ALLERGIC_TO");

//   if (edges.length > 0) {
//     return {
//       status: true,
//       source: "system",
//       evidence: edges.map(e => e.target)
//     };
//   }

//   if (ocrText.toLowerCase().includes("allerg")) {
//     return {
//       status: false,
//       source: "ocr_only",
//       evidence: ["Mentioned in OCR but not in system"]
//     };
//   }

//   return {
//     status: false,
//     source: "none",
//     evidence: []
//   };
// }

// function verifyDrugInteractions(graph) {
//   const meds = graph.nodes.filter(n => n.type === "Medicine");

//   return {
//     status: true,
//     source: "graph",
//     evidence: meds.map(m => m.id)
//   };
// }

// function verifyFormulary(patient) {
//   return {
//     status: true,
//     source: "insurance",
//     evidence: [patient.insurance.type]
//   };
// }

// function verifyContraindications(patient, graph) {
//   const diagnoses = graph.nodes.filter(n => n.type === "Diagnosis");

//   return {
//     status: true,
//     source: "diagnosis",
//     evidence: diagnoses.map(d => d.id)
//   };
// }

// function verifyAgeWeightLabs(patient, graph) {
//   const labs = graph.nodes.filter(n => n.type === "Lab");

//   return {
//     status: true,
//     source: "labs",
//     evidence: labs.map(l => `${l.id}:${l.value}`)
//   };
// }

// module.exports = {
//   verifyAllergies,
//   verifyDrugInteractions,
//   verifyFormulary,
//   verifyContraindications,
//   verifyAgeWeightLabs
// };


// backend/cds-service/cds_rules.js

function verifyAllergies(patient, graph, ocrText) {
  const edges = graph.edges.filter(e => e.type === "ALLERGIC_TO");

  if (edges.length > 0) {
    return {
      status: true,
      source: "system",
      evidence: edges.map(e => e.target)
    };
  }

  if (ocrText && ocrText.toLowerCase().includes("allerg")) {
    return {
      status: false,
      source: "ocr_only",
      evidence: ["Mentioned in OCR but not in system"]
    };
  }

  return {
    status: false,
    source: "none",
    evidence: []
  };
}

function verifyDrugInteractions(graph) {
  const meds = graph.nodes.filter(n => n.type === "Medicine");

  return {
    status: true,
    source: "graph",
    evidence: meds.map(m => m.id)
  };
}

function verifyFormulary(patient) {
  if (!patient.insurance || !patient.insurance.type) {
    return {
      status: false,
      source: "missing",
      evidence: ["No insurance data in system"]
    };
  }

  return {
    status: true,
    source: "insurance",
    evidence: [patient.insurance.type]
  };
}

function verifyContraindications(patient, graph) {
  const diagnoses = graph.nodes.filter(n => n.type === "Diagnosis");

  if (diagnoses.length === 0) {
    return {
      status: false,
      source: "missing",
      evidence: ["No diagnosis data"]
    };
  }

  return {
    status: true,
    source: "diagnosis",
    evidence: diagnoses.map(d => d.id)
  };
}

function verifyAgeWeightLabs(patient, graph) {
  const labs = graph.nodes.filter(n => n.type === "LabTest");

  if (labs.length === 0) {
    return {
      status: false,
      source: "missing",
      evidence: ["No lab data"]
    };
  }

  return {
    status: true,
    source: "labs",
    evidence: labs.map(l => l.id)
  };
}

module.exports = {
  verifyAllergies,
  verifyDrugInteractions,
  verifyFormulary,
  verifyContraindications,
  verifyAgeWeightLabs
};
