const Anthropic = require("@anthropic-ai/sdk");

const client = new Anthropic();

module.exports = async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { essay, prompt, keyPoints } = req.body;

  if (!essay || !essay.trim()) {
    return res.status(400).json({ error: "Essay text is required" });
  }

  if (!prompt) {
    return res.status(400).json({ error: "Essay prompt is required" });
  }

  const systemPrompt = `You are an expert UIL Social Studies essay grader for high school students preparing for UIL competitions. You grade essays using the UIL Social Studies rubric, which emphasizes:

- Directly addressing the prompt
- Including specific historical facts, dates, names, and events
- Covering as many relevant key points as possible within the time limit
- Clear organization and logical flow
- Concise, focused writing (UIL essays are typically 7 minutes)

You provide constructive, encouraging feedback that helps students improve. Be specific about what they did well and what they missed.

Respond ONLY with valid JSON in this exact format:
{
  "score": <number 1-10>,
  "summary": "<1-2 sentence overall assessment>",
  "strengths": ["<strength 1>", "<strength 2>", ...],
  "improvements": ["<area to improve 1>", "<area to improve 2>", ...],
  "keyPointsCovered": ["<key point the student addressed>", ...],
  "keyPointsMissed": ["<key point the student should have included>", ...],
  "suggestions": "<1-2 paragraph of specific advice for improving this essay>"
}`;

  const userMessage = `Grade this UIL Social Studies essay.

ESSAY PROMPT:
${prompt}

KEY POINTS EXPECTED:
${keyPoints.map((p, i) => `${i + 1}. ${p}`).join("\n")}

STUDENT'S ESSAY:
${essay}

Provide your grading as JSON.`;

  try {
    const message = await client.messages.create({
      model: "claude-haiku-4-5-20251001",
      max_tokens: 1024,
      messages: [{ role: "user", content: userMessage }],
      system: systemPrompt,
    });

    const text = message.content[0].text;

    // Parse the JSON response
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      return res.status(500).json({ error: "Failed to parse grading response" });
    }

    const feedback = JSON.parse(jsonMatch[0]);
    return res.status(200).json(feedback);
  } catch (err) {
    console.error("Essay grading error:", err);

    if (err.status === 401) {
      return res.status(500).json({ error: "API key not configured. Set ANTHROPIC_API_KEY in Vercel environment variables." });
    }

    return res.status(500).json({ error: "Failed to grade essay. Please try again." });
  }
};
