
import {
  LayoutDashboard,
  Cloud,
  FolderKanban,
  CreditCard,
  ChartNoAxesCombined,
  Settings,
  CircleHelp,
  Zap,
  Server,
  Wallet,
  Sparkles,
} from "lucide-react";

import { NavLink } from "react-router-dom";

const navigation = [
  { name: "Overview", path: "/", icon: LayoutDashboard },
  { name: "Cloud Providers", path: "/providers", icon: Cloud },
  { name: "Projects", path: "/projects", icon: FolderKanban },
  { name: "Resources", path: "/resources", icon: Server },
  { name: "Budgets", path: "/budgets", icon: Wallet },
  { name: "Billing", path: "/billing", icon: CreditCard },
  { name: "Analytics", path: "/analytics", icon: ChartNoAxesCombined },
  { name: "AI Assistant", path: "/ai-assistant", icon: Sparkles },
];

function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-icon">
          <Zap size={23} />
        </div>

        <div>
          <h2>CloudWise</h2>
          <span>AI PLATFORM</span>
        </div>
      </div>

      <div className="nav-label">WORKSPACE</div>

      <nav className="sidebar-nav">
        {navigation.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              to={item.path}
              key={item.name}
              end={item.path === "/"}
              className={({ isActive }) =>
                `nav-item ${isActive ? "active" : ""}`
              }
            >
              <Icon size={18} />
              <span>{item.name}</span>
            </NavLink>
          );
        })}
      </nav>

      <div className="sidebar-bottom">
        <div className="nav-item">
          <CircleHelp size={18} />
          <span>Help & Support</span>
        </div>

        <div className="nav-item">
          <Settings size={18} />
          <span>Settings</span>
        </div>

        <div className="sidebar-profile">
          <div className="profile-avatar">CW</div>

          <div>
            <strong>Cloud Admin</strong>
            <small>Administrator</small>
          </div>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;
