const axios = require("axios");

/**
 * Build the clinical verification prompt
 */
function buildPrompt(evidence, patientJson) {
  return `
You are a clinical decision support system.

EVIDENCE FROM RECORDS:
${evidence}

PATIENT DATA:
${patientJson}

Verify the following and return STRICT JSON ONLY:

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

Rules:
- Output ONLY valid JSON
- No markdown
- No explanations
- No extra text
`;
}

/**
 * Call Ollama and safely parse JSON
 */
async function verify(evidence, patientJson) {
  try {
    const prompt = buildPrompt(evidence, patientJson);

    const res = await axios.post(
      "http://ollama-sales.mobiusdtaas.ai/api/generate",
      {
        model: "llama3",
        prompt,
        stream: false
      },
      { timeout: 60000 }
    );

    const text = res?.data?.response;

    // Guard: empty or undefined response
    if (!text || text.trim().length === 0) {
      console.error("LLM returned empty response");
      return {
        error: "LLM_EMPTY_RESPONSE"
      };
    }

    // Try to parse JSON safely
    try {
      return JSON.parse(text);
    } catch (parseErr) {
      console.error("LLM returned INVALID JSON:");
      console.error("---- RAW OUTPUT START ----");
      console.error(text);
      console.error("---- RAW OUTPUT END ----");

      return {
        error: "LLM_INVALID_JSON",
        raw_output: text
      };
    }

  } catch (err) {
    console.error("Error calling Ollama:");
    console.error(err.message);

    return {
      error: "LLM_CALL_FAILED",
      message: err.message
    };
  }
}

module.exports = { verify };
