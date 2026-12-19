
const { askOpenRouter } = require("../services/openrouter.service");
const { getAIContext } = require("../services/aiContext.service");

const chatWithAI = async (req, res) => {
  try {
    const { question } = req.body;

    if (!question || typeof question !== "string" || !question.trim()) {
      return res.status(400).json({
        success: false,
        message: "Please provide a valid question.",
      });
    }

    // Fetch actual application data from MongoDB
    const context = await getAIContext();

    // Generate an answer using the retrieved data
    const answer = await askOpenRouter(question.trim(), context);

    return res.status(200).json({
      success: true,
      answer,
    });
  } catch (error) {
    console.error("CloudWise AI Error:", error);

    return res.status(500).json({
      success: false,
      message: "AI assistant could not process your request.",
      error: error.message,
    });
  }
};

module.exports = { chatWithAI };
