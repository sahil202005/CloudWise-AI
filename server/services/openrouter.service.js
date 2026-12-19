
const OPENROUTER_URL = "https://openrouter.ai/api/v1/chat/completions";

const MODEL = "openrouter/free";

const SYSTEM_PROMPT = `
You are CloudWise AI, an intelligent multi-cloud cost and resource
management assistant.

Your responsibilities:
1. Explain cloud resource and billing information.
2. Identify cost anomalies from the data provided.
3. Recommend cloud cost optimization strategies.
4. Explain budget utilization and potential risks.
5. Answer questions using the supplied application data.

Important rules:
- Use only the data provided.
- Never claim to access live AWS, Azure, or GCP accounts.
- Never invent costs, resources, or alerts.
- Distinguish actual data from recommendations.
- If information is missing, say so.
- Give practical recommendations.
`;

const askOpenRouter = async (question, context = {}) => {
  if (!process.env.OPENROUTER_API_KEY) {
    throw new Error("OPENROUTER_API_KEY is missing.");
  }

  const response = await fetch(OPENROUTER_URL, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
      "Content-Type": "application/json",
      "X-Title": "CloudWise AI",
    },
    body: JSON.stringify({
      model: MODEL,
      messages: [
        {
          role: "system",
          content: SYSTEM_PROMPT,
        },
        {
          role: "user",
          content: `
Application data:
${JSON.stringify(context, null, 2)}

Question:
${question}
`,
        },
      ],
      temperature: 0.4,
      max_tokens: 1000,
    }),
  });

  const data = await response.json();

  if (!response.ok || data.error) {
    throw new Error(
      data.error?.message || `OpenRouter request failed: ${response.status}`
    );
  }

  const answer = data.choices?.[0]?.message?.content;

  if (!answer) {
    throw new Error("OpenRouter returned an empty response.");
  }

  return answer;
};

module.exports = { askOpenRouter };
