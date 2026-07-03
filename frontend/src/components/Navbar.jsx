import { Link, useLocation } from "react-router-dom";

function Navbar() {
  const location = useLocation();

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary shadow">
      <div className="container">
        <Link className="navbar-brand fw-bold fs-4" to="/dashboard">
          🎓 Student Management
        </Link>

        <div className="navbar-nav ms-auto">

          <Link
            className={`nav-link ${
              location.pathname === "/dashboard" ? "active fw-bold" : ""
            }`}
            to="/dashboard"
          >
            Dashboard
          </Link>

          <Link
            className={`nav-link ${
              location.pathname === "/students" ? "active fw-bold" : ""
            }`}
            to="/students"
          >
            Students
          </Link>

          <Link
            className={`nav-link ${
              location.pathname === "/add-student" ? "active fw-bold" : ""
            }`}
            to="/add-student"
          >
            Add Student
          </Link>

        </div>
      </div>
    </nav>
  );
}

export default Navbar;