import { NavLink } from "react-router-dom";

const Sidebar = () => {
  return (
    <aside className="sidebar">
      <h2 className="logo">🤖 FactAI</h2>

      <nav className="nav-links">
        <NavLink to="/" end>
          🏠 Dashboard
        </NavLink>

        <NavLink to="/fact-check">
          🧪 Fact Check
        </NavLink>

        <NavLink to="/profile">
          👤 Profile
        </NavLink>
      </nav>
    </aside>
  );
};

export default Sidebar;


