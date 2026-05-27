import { Link } from "react-router-dom";
function Sidebar() {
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
    </div>
  );
}

export default Sidebar;
