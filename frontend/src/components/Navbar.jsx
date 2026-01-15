import { useTheme } from "../context/ThemeContext";
import { useNavigate } from "react-router-dom";

const Navbar = () => {
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();

  return (
    <header className="navbar">
      <h2 className="page-title">Fact Checking AI Agent</h2>

      <div className="nav-actions">
        <button onClick={toggleTheme}>
          {theme === "dark" ? "🌙 Dark" : "☀️ Light"}
        </button>

        <button onClick={() => navigate("/login")}>
          Login
        </button>
      </div>
    </header>
  );
};

export default Navbar;
