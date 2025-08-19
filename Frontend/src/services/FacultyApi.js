import axios from 'axios';

const API_URL = 'http://localhost:5000/api/v1/faculty';

// 👉 Create Faculty
export const createFaculty = async (facultyData) => {
  return await axios.post(API_URL, facultyData);
};

// 👉 Get All Faculties
export const getFaculties = async () => {
  return await axios.get(API_URL);
};

// 👉 Update Faculty
export const updateFaculty = async (id, updatedData) => {
  return await axios.put(`${API_URL}/${id}`, updatedData);
};

// 👉 Delete Faculty
export const deleteFaculty = async (id) => {
  return await axios.delete(`${API_URL}/${id}`);
};
