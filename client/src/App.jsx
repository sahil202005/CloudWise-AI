
import Budgets from "./pages/Budgets";
import Resources from "./pages/Resources";
import Analytics from "./pages/Analytics";
import Providers from "./pages/Providers";
import Billing from "./pages/Billing";
import Sidebar from "./components/Sidebar";
import Dashboard from "./components/Dashboard";
import Projects from "./pages/Projects";
import AIAssistant from "./pages/AIAssistant";

import { BrowserRouter, Routes, Route } from "react-router-dom";

import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <div className="app-layout">
        <Sidebar />

        <div className="main-content">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/providers" element={<Providers />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/billing" element={<Billing />} />
            <Route path="/analytics" element={<Analytics />} />
            <Route path="/resources" element={<Resources />} />
            <Route path="/budgets" element={<Budgets />} />

            {/* AI Assistant */}
            <Route path="/ai-assistant" element={<AIAssistant />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;
