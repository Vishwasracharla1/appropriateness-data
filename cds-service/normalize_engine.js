// rag/normalize_engine.js
const fs = require("fs");
const { v4: uuidv4 } = require("uuid");

function runNormalize(patientId) {
  const data = JSON.parse(
    fs.readFileSync("clinical_master2.json", "utf8")
  );

  const patient = data.find(p => p.patient_id === patientId);
  if (!patient) throw new Error("Patient not found");

  // --- Medication Review ---
  const medications = (patient.medication_instruction || []).flatMap(order =>
    // (order.medicines || []).map(m => ({
    //   id: m.med_order_id || order.medication_order_id,
    //   drug_name: m.medicine_name,
    //   drug_code: m.drug_code || "",
    //   dose: m.dose,
    //   frequency: m.frequency,
    //   route: m.route,
    //   form: "Rx",
    //   start_date: m.start_datetime,
    //   end_date: m.end_datetime,
    //   instructions: m.instructions || m.administration_timing,
    //   status: patient.diagnosis_status || "Confirmed",
    //   provider: {
    //     id: order.provider_id || "",
    //     name: "Unknown",
    //     specialty: patient.department || ""
    //   },
    //   diagnosis: {
    //     description: patient.diagnosis_description,
    //     code: patient.icd10_code,
    //     status: patient.diagnosis_status
    //   },
    //   alerts: []
    // }))
    (order.medicines || []).map(m => ({
  id: m.med_order_id || order.medication_order_id || null,
  drug_name: m.medicine_name || null,
  drug_code: m.drug_code || null,
  dose: m.dose || null,
  frequency: m.frequency || null,
  route: m.route || null,
  form: "Rx",
  start_date: m.start_datetime || null,
  end_date: m.end_datetime || null,
  instructions: m.instructions || m.administration_timing || null,

  status: patient.diagnosis_status || "Not Available",

  provider: {
    id: order.provider_id || patient.managing_responsible_physician_id || null,
    name: order.provider_name || patient.provider_name || null,
    specialty: patient.department || null
  },

  diagnosis: {
    description: patient.diagnosis_description || null,
    code: patient.icd10_code || null,
    status: patient.diagnosis_status || "Not Available"
  },

  alerts: []
}))
  );

  // --- Labs ---
  const recentLabs = (patient.lab_results || []).flatMap(lr =>
    (lr.investigations || []).map(inv => ({
      id: lr.lab_result_id || lr.investigation_order_id,
      test_name: inv.test_name,
      value: inv.value || "",
      unit: inv.unit || "",
      normal_range: inv.reference_range || "",
      status: "Normal",
      result_datetime: inv.result_datetime || inv.performed_datetime,
      date: new Date(
        parseInt(inv.result_datetime || inv.performed_datetime)
      ).toISOString()
    }))
  );

  const traceId = uuidv4();

  return {
    trace_id: traceId,
    medicationReview: {
      medications,
      lastSynced: new Date().toISOString(),
      totalMedications: medications.length
    },
    patientContext: {
      demographics: {
        name: patient.name,
        mrn: patient.mrn,
        age: patient.age,
        gender: patient.gender,
        dob: patient.dob
      },
      encounter: {
        department: patient.department,
        bed_id: patient.bed_id,
        care_status: patient.care_status,
        admission_datetime: patient.admission_datetime,
        discharge_datetime: patient.discharge_datetime
      },
      recentLabs,
      insurance: {
        type: patient.insurance_type,
        coverage_status: "Active"
      }
    },
    observability: {
      trace_id: traceId,
      latency_ms: 0,
      confidence: 1.0,
      quality_flags: []
    }
  };
}

module.exports = { runNormalize };
