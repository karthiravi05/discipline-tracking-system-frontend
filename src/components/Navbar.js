import { useNavigate } from "react-router-dom";

function Navbar({ title }) {
  const navigate = useNavigate();

  return (
    <div className="navbar">

      {/* LEFT - BACK */}
      <button
        className="nav-btn"
        onClick={() => navigate(-1)}
      >
        Back
      </button>

      {/* CENTER TITLE */}
      <h2 className="nav-title">{title}</h2>

      {/* RIGHT - LOGOUT */}
      <button
        className="nav-btn"
        onClick={() => navigate("/")}
      >
        Logout
      </button>

    </div>
  );
}

export default Navbar;
