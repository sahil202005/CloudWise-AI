
import { useState, useRef, useEffect } from "react";
import { Send, Sparkles, Bot, User, Trash2 } from "lucide-react";
import api from "../services/api";
import "./AIAssistant.css";

function AIAssistant() {
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content:
        "Hello! I'm CloudWise AI. Ask me about your cloud costs, budgets, resources, anomalies, or optimization recommendations.",
    },
  ]);
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const sendMessage = async (text = question) => {
    if (!text.trim() || loading) return;

    const userMessage = text.trim();

    setMessages((prev) => [
      ...prev,
      { role: "user", content: userMessage },
    ]);

    setQuestion("");
    setLoading(true);

    try {
      const response = await api.post("/ai/chat", {
        question: userMessage,
      });

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: response.data.answer,
        },
      ]);
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            error.response?.data?.message ||
            "Unable to connect to CloudWise AI. Please try again.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const suggestions = [
    " What is the total cloud expenditure across all providers?",
    " Which provider contributes the highest percentage of total cloud spending?",
    " Compare AWS, Azure and GCP based on total expenditure.",
    " Which cloud services contribute most to the overall billing?",
    " What is the average cost per billing record?",
    " Which cloud provider has the lowest expenditure?"
  ];

  return (
    <div className="ai-assistant-page">
      <div className="ai-header">
        <div className="ai-heading">
          <div className="ai-icon">
            <Sparkles size={24} />
          </div>

          <div>
            <h1>CloudWise AI Assistant</h1>
            <p>Your intelligent multi-cloud cost and resource assistant</p>
          </div>
        </div>

        <button
          className="clear-chat-btn"
          onClick={() =>
            setMessages([
              {
                role: "assistant",
                content: "Hello! How can I help you with CloudWise AI?",
              },
            ])
          }
        >
          <Trash2 size={16} />
          Clear Chat
        </button>
      </div>

      <div className="ai-chat-container">
        <div className="ai-messages">
          {messages.map((message, index) => (
            <div
              key={index}
              className={`message-row ${message.role}`}
            >
              <div className="message-avatar">
                {message.role === "assistant" ? (
                  <Bot size={19} />
                ) : (
                  <User size={19} />
                )}
              </div>

              <div className="message-content">
                <strong>
                  {message.role === "assistant" ? "CloudWise AI" : "You"}
                </strong>
                <p>{message.content}</p>
              </div>
            </div>
          ))}

          {loading && (
            <div className="message-row assistant">
              <div className="message-avatar">
                <Bot size={19} />
              </div>
              <div className="message-content">
                <strong>CloudWise AI</strong>
                <p>Analyzing your question...</p>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {messages.length === 1 && (
          <div className="ai-suggestions">
            <h3>Suggested questions</h3>

            <div className="suggestion-list">
              {suggestions.map((suggestion) => (
                <button
                  key={suggestion}
                  onClick={() => sendMessage(suggestion)}
                >
                  <Sparkles size={15} />
                  {suggestion}
                </button>
              ))}
            </div>
          </div>
        )}

        <form
          className="ai-input-area"
          onSubmit={(e) => {
            e.preventDefault();
            sendMessage();
          }}
        >
          <input
            type="text"
            placeholder="Ask anything about your cloud infrastructure..."
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            disabled={loading}
          />

          <button type="submit" disabled={loading || !question.trim()}>
            <Send size={18} />
            Send
          </button>
        </form>

        <p className="ai-disclaimer">
          AI-generated responses. Verify recommendations before applying
          infrastructure changes.
        </p>
      </div>
    </div>
  );
}

export default AIAssistant;
