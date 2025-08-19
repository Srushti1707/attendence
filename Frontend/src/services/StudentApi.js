import axios from 'axios'
const API_BASE = "http://localhost:5000/api/v1/students"; // 👈 Your Express server port

export const createStudent = (studentData) =>
  axios.post(`${API_BASE}/create`, studentData);

export const getStudents = () =>
  axios.get(`${API_BASE}`);

export const updateStudent = (id, studentData) =>
  axios.put(`${API_BASE}/${id}`, studentData);

export const deleteStudent = (id) =>
  axios.delete(`${API_BASE}/${id}`);
