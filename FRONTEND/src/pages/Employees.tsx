import {
  getEmployees,
  addEmployee,
  updateEmployee,
  deleteEmployee,
} from "../services/employeeService";
import { useEffect, useState } from "react";
import EmployeeCard from "../components/EmployeeCard";
import { Employee } from "../types/Employee";
function Employees() {
  useEffect(() => {
    getEmployees()
      .then((response) => {
        setEmployees(response.data);

        setLoading(false);
      })
      .catch((error) => {
        console.log(error);

        if (error.response?.status === 401) {
          setError("Your session has expired. Please login again.");
        } else if (error.response?.status === 403) {
          setError("You don't have permission to view employees.");
        } else {
          setError("Failed to load employees.");
        }

        setLoading(false);
      });
  }, []);
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [loading, setLoading] = useState(true);
  const [name, setName] = useState("");
  const [role, setRole] = useState("");
  const [editingId, setEditingId] = useState<number | null>(null);
  const [error, setError] = useState("");
  if (loading) {
    return <h2>Loading employees...</h2>;
  }
  return (
    <div>
      <h1>Employees Page</h1>

      <div className="employee-form">
        <input
          type="text"
          placeholder="Enter employee name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="employee-input"
        />

        <input
          type="text"
          placeholder="Enter employee role"
          value={role}
          onChange={(e) => setRole(e.target.value)}
          className="employee-input"
        />
      </div>

      <button
        onClick={() => {
          if (name.trim() === "" || role.trim() === "") {
            alert("Please enter name and role");
            return;
          }

          if (editingId === null) {
            const employeeExists = employees.some(
              (employee) => employee.name.toLowerCase() === name.toLowerCase(),
            );

            if (employeeExists) {
              alert("Employee already exists");
              return;
            }
          }

          if (editingId !== null) {
            updateEmployee(editingId!, {
              id: editingId,
              name,
              role,
            })
              .then((response) => {
                setEmployees(
                  employees.map((employee) =>
                    employee.id === editingId ? response.data : employee,
                  ),
                );

                setEditingId(null);
                setName("");
                setRole("");
              })
              .catch((error) => {
                console.log(error);
              });
          } else {
            addEmployee({
              name,
              role,
            })
              .then((response) => {
                setEmployees([...employees, response.data]);
                setName("");
                setRole("");
              })
              .catch((error) => {
                console.log(error);
              });
          }

          setName("");
          setRole("");
        }}
        className="add-button"
      >
        {editingId !== null ? "Save Employee" : "Add Employee"}
      </button>

      <div>
        {loading ? (
          <p>Loading employees...</p>
        ) : employees.length === 0 ? (
          <p>No employees found.</p>
        ) : (
          employees.map((employee) => (
            <EmployeeCard
              key={employee.id}
              name={employee.name}
              role={employee.role}
              onDelete={() => {
                if (window.confirm("Delete employee?")) {
                  deleteEmployee(employee.id)
                    .then(() => {
                      setEmployees(
                        employees.filter((emp) => emp.id !== employee.id),
                      );
                    })
                    .catch((error) => {
                      console.log(error);
                    });
                }
              }}
              onEdit={() => {
                setName(employee.name);
                setRole(employee.role);
                setEditingId(employee.id);
              }}
            />
          ))
        )}
      </div>
    </div>
  );
}

export default Employees;
