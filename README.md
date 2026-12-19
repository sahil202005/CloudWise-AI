# ☁️ CloudWise AI
### Unified Multi-Cloud Cost & Resource Intelligence Platform

An AI-powered platform for monitoring cloud expenditure, analyzing resource utilization, tracking budgets, and exploring cloud billing through an interactive dashboard and conversational AI assistant.

---

## 🚀 Live Demo

| Platform | Link |
|---|---|
| 🌐 Live Website | [CloudWise AI](https://cloud-wise-ai-red.vercel.app/) |
| 🤖 AI Assistant | [Open AI Assistant](https://cloud-wise-ai-red.vercel.app/ai-assistant) |
| ⚙️ Backend API | [Render API](https://cloudwise-ai-wvcv.onrender.com/api) |
| 💚 API Health | [Check API Status](https://cloudwise-ai-wvcv.onrender.com/api/health) |
| 💻 GitHub | [Source Code](https://github.com/sahil202005/CloudWise-AI) |

---

## ✨ Features

- **Unified Cloud Dashboard:** Consolidated cloud expenditure across AWS, Azure, and GCP.
- **Billing Analytics:** Monthly spending trends, provider comparisons, and project-wise costs.
- **Resource Management:** View and organize cloud resource information.
- **Budget Monitoring:** Review project budgets, allocations, and alert thresholds.
- **AI Assistant:** Ask natural-language questions about application data using OpenRouter.
- **Cost Anomaly Management:** Review recorded anomalies, severity, type, and status.

---

## 🛠️ Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React.js, JavaScript, CSS |
| Build Tool | Vite |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas, Mongoose |
| AI Integration | OpenRouter API |
| HTTP Client | Axios |
| Data Processing | Node.js, CSV Parser |
| Deployment | Vercel, Render |
| Version Control | Git, GitHub |

---

## 🏗️ System Architecture

```text
                  USER
                   |
                   v
          React.js Frontend
                Vercel
                   |
                   v
          Node.js + Express
              REST API
                Render
                   |
          +--------+--------+
          |                 |
          v                 v
      MongoDB Atlas     OpenRouter
          |              AI Model
          |                 |
          +--------+--------+
                   |
                   v
             API Response
                   |
                   v
          React.js Dashboard
```

---

## 📂 Project Structure

```text
CloudWise-AI/
│
├── client/
│   ├── public/
│   ├── src/
│   ├── package.json
│   └── .env.example
│
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── services/
│   ├── scripts/
│   ├── server.js
│   └── package.json
│
├── datasets/
├── .gitignore
└── README.md
```

---

## ⚙️ Installation & Setup

### Prerequisites

- Node.js and npm
- MongoDB Atlas account
- OpenRouter API key
- Git

### 1. Clone Repository

```bash
git clone https://github.com/sahil202005/CloudWise-AI.git
cd CloudWise-AI
```

### 2. Backend Setup

```bash
cd server
npm install
```

Create a `.env` file inside the `server` folder:

```env
PORT=5000
NODE_ENV=development
MONGODB_URI=your_mongodb_connection_string
OPENROUTER_API_KEY=your_openrouter_api_key
```

Start the backend:

```bash
npm run dev
```

Backend URL: `http://localhost:5000`

### 3. Frontend Setup

Open another terminal:

```bash
cd client
npm install
```

Create a `.env` file inside the `client` folder:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm run dev
```

Open the local URL provided by Vite.

**Security:** Never upload actual `.env` files or API keys to GitHub.

---

## 🔌 API Endpoints

| Module | Endpoint |
|---|---|
| Health Check | `GET /api/health` |
| Projects | `/api/projects` |
| Billing | `/api/billing` |
| Resources | `/api/resources` |
| Budgets | `/api/budgets` |
| Analytics | `/api/analytics` |
| Anomalies | `/api/anomalies` |
| AI Assistant | `/api/ai` |

### AI Chat API

**Endpoint:** `POST /api/ai/chat`

Request:

```json
{
  "question": "Compare AWS, Azure and GCP based on total expenditure."
}
```

The backend retrieves relevant context from MongoDB and sends it to the OpenRouter model to generate an AI response.

---

## 🤖 Code0 – AI-Assisted Development

Code0 was used as an AI-assisted development tool during the project.

Document 3–5 genuine activities, including your independent verification:

| Activity | AI Assistance | Independent Verification |
|---|---|---|
| Backend Development | Add actual Code0 task | Add your test or code review |
| Frontend Development | Add actual Code0 task | Add your UI verification |
| API Integration | Add actual Code0 task | Add your API testing |
| Database Integration | Add actual Code0 task | Add your MongoDB verification |
| Debugging | Add actual Code0 task | Explain the fix and test |

Replace these placeholders with your actual Code0 activities before assessment submission.

---

## 📸 Application Screenshots

Create a `screenshots` folder and add actual screenshots of:

- Main Dashboard
- Billing Analytics
- Resource Management
- Budget Monitoring
- AI Assistant

Example:

```md
![Dashboard](screenshots/dashboard.png)

![AI Assistant](screenshots/ai-assistant.png)
```

---

## 🧪 Testing

- Backend health endpoint verification.
- MongoDB connection and data retrieval.
- REST API request and response testing.
- Dashboard data loading.
- Frontend and backend integration.
- AI Assistant response testing.
- Error handling and invalid input testing.

---

## 🔮 Future Enhancements

- Direct AWS, Azure, and Google Cloud integrations.
- Real-time cloud billing synchronization.
- Machine-learning-based cost anomaly detection.
- AI-powered cloud cost optimization recommendations.
- Automated budget alerts and notifications.
- Role-based authentication.
- Cloud resource optimization and forecasting.

---

## ⚠️ Current Limitations

- The current demonstration uses a prepared dataset rather than live cloud billing synchronization.
- AI responses depend on available database context and external AI service availability.
- Real-time cloud monitoring and automated resource optimization are planned enhancements.

---

## 👨‍💻 Developer

**Sahil Bidwai**

Computer Engineering | AI & GenAI Developer

[GitHub Profile](https://github.com/sahil202005)

---

⭐ If you like this project, consider giving the repository a star!

**CloudWise AI – Making Multi-Cloud Cost Intelligence Smarter.**
