import dotenv from "dotenv";
dotenv.config();

import OpenAI from "openai";

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

export async function generateSuggestions(resume, jd, matched, missing, score) {
  try {
    const prompt = `
Resume:
${resume}

Job Description:
${jd}

Matched keywords: ${matched.join(", ")}
Missing keywords: ${missing.join(", ")}

ATS Score: ${score}

Give professional suggestions to improve the resume for this job.
Return ONLY plain text (no JSON).
    `;

    const response = await client.responses.create({
      model: "gpt-4.1-mini",
      input: prompt
    });

    const suggestions =
      response.output_text ||
      response.output?.[0]?.content?.[0]?.text ||
      "No suggestions available.";

    return suggestions;

  } catch (err) {
    console.error("Suggestion generator error:", err);
    return "Error generating suggestions.";
  }
}
