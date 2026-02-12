function verificationPrompt(ocr, kb) {
return `
You are a clinical decision support system.

OCR TEXT:
${ocr}

PATIENT DATA (JSON):
${kb}

Verify and return STRICT JSON:

{
  "allergies_verified": {
    "status": true|false,
    "evidence": "..."
  },
  "drug_interactions_checked": {
    "status": true|false,
    "issues": []
  },
  "formulary_compliance": {
    "status": true|false,
    "insurance": "..."
  },
  "contraindications": {
    "status": true|false,
    "notes": "..."
  },
  "age_weight_labs_appropriate": {
    "status": true|false,
    "issues": []
  }
}

Do not hallucinate. Use only given data.
`;
}

module.exports = { verificationPrompt };
