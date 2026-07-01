import { Link } from "react-router-dom";
function Sidebar() {
  const logout = () => {
    localStorage.removeItem("token");
    window.location.href = "/login";
  };
  return (
    <div className="sidebar">
      <h2>EMS</h2>

      <Link to="/">Dashboard</Link>

      <br />
      <br />

      <Link to="/employees">Employees</Link>

      <br />
      <br />

      <Link to="/settings">Settings</Link>

      <br />
      <br />

      <button onClick={logout}>Logout</button>
    </div>
  );
}

export default Sidebar;
