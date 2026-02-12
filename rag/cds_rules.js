// rag/cds_rules.js

// ---------------- ALLERGIES ----------------
function verifyAllergies(patient) {
  if (!patient.allergies || patient.allergies.length === 0) {
    return {
      status: false,
      evidence: "Allergy data not present in system — confirm manually"
    };
  }

  return {
    status: true,
    evidence: patient.allergies
      .map(a => `${a.allergen_name} (${a.severity})`)
      .join(", ")
  };
}

// ---------------- DRUG INTERACTIONS ----------------
function verifyDrugInteractions(medicationOrders) {
  if (!medicationOrders || medicationOrders.length === 0) {
    return {
      status: false,
      issues: ["No medications found"]
    };
  }

  const drugNames = medicationOrders.flatMap(order =>
    (order.medicines || []).map(m =>
      m.medicine_name.toLowerCase()
    )
  );

  const issues = [];

  // Basic hard-coded interaction rules (expand later)
  if (drugNames.includes("pregabalin") &&
      drugNames.includes("oxycodone")) {
    issues.push(
      "Pregabalin + Oxycodone → CNS/respiratory depression risk"
    );
  }

  if (drugNames.includes("ibuprofen") &&
      drugNames.includes("enoxaparin")) {
    issues.push(
      "Ibuprofen + Enoxaparin → increased bleeding risk"
    );
  }

  return {
    status: issues.length === 0,
    issues
  };
}

// ---------------- FORMULARY ----------------
function verifyFormulary(patient) {
  if (!patient.insurance_type) {
    return {
      status: false,
      insurance: "Unknown"
    };
  }

  return {
    status: true,
    insurance: patient.insurance_type
  };
}

// ---------------- CONTRAINDICATIONS ----------------
function verifyContraindications(patient, medicationOrders) {
  const conditions = (patient.comorbidities || "").toLowerCase();

  const drugNames = medicationOrders.flatMap(order =>
    (order.medicines || []).map(m =>
      m.medicine_name.toLowerCase()
    )
  );

  const notes = [];

  if (conditions.includes("asthma") &&
      drugNames.includes("ibuprofen")) {
    notes.push("NSAIDs may worsen asthma");
  }

  if (conditions.includes("hypertension") &&
      drugNames.includes("etoricoxib")) {
    notes.push("COX-2 inhibitors may increase BP");
  }

  return {
    status: notes.length === 0,
    notes: notes.join("; ")
  };
}

// ---------------- AGE / WEIGHT / LABS ----------------
function verifyDosing(patient) {
  const issues = [];

  if (patient.age && patient.age < 12) {
    issues.push("Pediatric dosing required");
  }

  if (patient.vitals && patient.vitals.length > 0) {
    const bmi = parseFloat(patient.vitals[0].bmi);
    if (!isNaN(bmi) && bmi < 18.5) {
      issues.push("Underweight — dose adjustment may be needed");
    }
  }

  if (patient.lab_results && patient.lab_results.length > 0) {
    patient.lab_results.forEach(labOrder => {
      (labOrder.investigations || []).forEach(test => {
        if (
          test.test_name?.toLowerCase().includes("creatinine") &&
          test.value &&
          test.value > 1.5
        ) {
          issues.push("Renal function impaired — review dosing");
        }
      });
    });
  }

  return {
    status: issues.length === 0,
    issues
  };
}

// ---------------- EXPORT ----------------
module.exports = {
  verifyAllergies,
  verifyDrugInteractions,
  verifyFormulary,
  verifyContraindications,
  verifyDosing
};
