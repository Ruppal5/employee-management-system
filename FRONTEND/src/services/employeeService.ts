import api from "./api";

export const getEmployees = () => {
  return api.get("/employees");
};

export const addEmployee = (employee: any) => {
  return api.post("/employees", employee);
};

export const updateEmployee = (
  id: number,
  employee: any
) => {
  return api.put(
    `/employees/${id}`,
    employee
  );
};

export const deleteEmployee = (id: number) => {
  return api.delete(`/employees/${id}`);
};