# CloudWise AI -- Unified Multi-Cloud Cost & Resource Intelligence Platform

CloudWise AI is an AI-powered multi-cloud cost and resource intelligence
platform designed to help organizations monitor cloud expenditure,
analyze resource utilization, track budgets, and explore billing through
an interactive dashboard and conversational AI assistant.

## Live Demo

-   **Frontend:** https://cloud-wise-ai-red.vercel.app/
-   **AI Assistant:** https://cloud-wise-ai-red.vercel.app/ai-assistant
-   **Backend API:** https://cloudwise-ai-wvcv.onrender.com/api
-   **API Health Check:**
    https://cloudwise-ai-wvcv.onrender.com/api/health
-   **GitHub:** https://github.com/sahil202005/CloudWise-AI

## Features

-   **Unified cloud cost dashboard:** View consolidated expenditure and
    compare AWS, Azure, and GCP spending.
-   **Billing analytics:** Explore monthly trends, provider
    distribution, and project-wise costs.
-   **Resource management:** View resource information across cloud
    providers.
-   **Budget monitoring:** Review project budgets, allocations, and
    alert thresholds.
-   **AI assistant:** Ask questions about application data using an
    OpenRouter-powered conversational interface.
-   **Anomaly management:** Review recorded cost anomaly information,
    including type, severity, and status.

## Technology Stack

  Category           Technologies
  ------------------ ---------------------------
  Frontend           React.js, JavaScript, CSS
  Build Tool         Vite
  Backend            Node.js, Express.js
  Database           MongoDB Atlas, Mongoose
  AI Integration     OpenRouter API
  HTTP Client        Axios
  Data Processing    Node.js, CSV Parser
  Frontend Hosting   Vercel
  Backend Hosting    Render
  Version Control    Git, GitHub

## System Architecture

``` text
                 User
                   |
                   v
          React.js Frontend
              (Vercel)
                   |
                   v
          Express.js REST API
              (Render)
              /         \\
             v           v
       MongoDB Atlas  OpenRouter AI
             \           /
              v         v
             API Response
                   |
                   v
          React.js Interface
```

## Project Structure

``` text
CloudWise-AI/
├── client/
│   ├── public/
│   ├── src/
│   ├── package.json
│   └── .env.example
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
├── datasets/
├── .gitignore
└── README.md
```

*This is a high-level structure; individual files may vary in the
repository.*

## Local Setup

### Prerequisites

-   Node.js and npm
-   MongoDB connection (for example, MongoDB Atlas)
-   OpenRouter API key
-   Git

### 1. Clone the repository

``` bash
git clone https://github.com/sahil202005/CloudWise-AI.git
cd CloudWise-AI
```

### 2. Set up the backend

``` bash
cd server
npm install
```

Create `server/.env`:

``` env
PORT=5000
NODE_ENV=development
MONGODB_URI=your_mongodb_connection_string
OPENROUTER_API_KEY=your_openrouter_api_key
```

Use the exact variable names expected by your backend configuration. Do
not commit real credentials.

Start the backend:

``` bash
npm run dev
```

The local backend is expected at `http://localhost:5000`.

### 3. Set up the frontend

Open another terminal:

``` bash
cd client
npm install
```

Create `client/.env`:

``` env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend:

``` bash
npm run dev
```

Open the local URL printed by Vite.

## API Overview

  Module         Endpoint
  -------------- -------------------
  Health Check   `GET /api/health`
  Projects       `/api/projects`
  Billing        `/api/billing`
  Resources      `/api/resources`
  Budgets        `/api/budgets`
  Analytics      `/api/analytics`
  Anomalies      `/api/anomalies`
  AI Assistant   `/api/ai`

### AI Chat

``` http
POST /api/ai/chat
Content-Type: application/json
```

Example request:

``` json
{
  "question": "Compare AWS, Azure and GCP based on total expenditure."
}
```

The backend gathers relevant application context from MongoDB and passes
it to the OpenRouter model to generate an answer.

## Code0 and AI-Assisted Development

The assessment asks for 3--5 examples of Code0 usage. Complete this
section with your **actual** activities and verification; do not claim
tasks you did not perform.

  -----------------------------------------------------------------------
  Activity                How Code0 assisted      Independent
                                                  verification and
                                                  outcome
  ----------------------- ----------------------- -----------------------
  1\. Backend development Add the actual task you Describe the code
                          used Code0 for.         review or test you
                                                  performed.

  2\. Frontend            Add the actual task you Describe the UI or
  development             used Code0 for.         functionality you
                                                  checked.

  3\. API integration     Add the actual task you Describe the API
                          used Code0 for.         request/response test.

  4\. Database            Add the actual task you Describe how you
  integration             used Code0 for.         checked MongoDB
                                                  connectivity or data.

  5\. Debugging and       Add the actual          Describe the fix and
  testing                 debugging task.         how you confirmed it.
  -----------------------------------------------------------------------

AI-generated code was reviewed and tested as part of development.
Replace the placeholders above with accurate details from your own work.

## Screenshots

Create a `screenshots/` folder and add screenshots of the actual
application. Suggested screenshots:

-   Main dashboard
-   Billing analytics
-   Resource management
-   Budget monitoring
-   AI assistant

After adding the images, embed them using Markdown, for example:

``` md
![Dashboard](screenshots/dashboard.png)
![AI Assistant](screenshots/ai-assistant.png)
```

## Testing Checklist

-   Backend health endpoint responds successfully.
-   MongoDB connection and data retrieval work.
-   Dashboard data loads.
-   Application navigation works.
-   AI assistant requests and responses work.
-   Invalid input and API errors are handled.

## Future Enhancements

-   Direct AWS, Azure, and Google Cloud account integrations.
-   Live cloud billing synchronization.
-   Advanced machine-learning-based cost anomaly detection.
-   AI-powered cloud cost optimization recommendations.
-   Automated budget alerts and notifications.
-   Role-based authentication and access control.
-   Infrastructure usage forecasting.

## Current Limitations

-   The demonstration uses a prepared dataset rather than live billing
    synchronization from cloud provider accounts.
-   AI answers depend on the data available in the application database
    and the availability of the external AI service.
-   Real-time cloud monitoring and automated resource optimization are
    future enhancements.

## Developer

**Sahil Bidwai**\
Computer Engineering \| AI & GenAI Developer

GitHub: https://github.com/sahil202005

------------------------------------------------------------------------

**CloudWise AI -- Making Multi-Cloud Cost Intelligence Smarter.**
