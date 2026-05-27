import axios from "axios";

const API_URL = "https://localhost:7212/api/employees";

export const getEmployees = () => {
  return axios.get(API_URL);
};

export const addEmployee = (employee: any) => {
  return axios.post(API_URL, employee);
};

export const updateEmployee = (
  id: number,
  employee: any
) => {
  return axios.put(
    `${API_URL}/${id}`,
    employee
  );
};

export const deleteEmployee = (id: number) => {
  return axios.delete(`${API_URL}/${id}`);
};
