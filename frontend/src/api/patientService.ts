import client from "./client";

// Get all patients
export const getPatients = () => {
  return client.get("/patients/");
};

// Create a new patient
export const createPatient = (data: any) => {
  return client.post("/patients/", data);
};

// Update an existing patient
export const updatePatient = (id: number, data: any) => {
  return client.put(`/patients/${id}/`, data);
};

// Delete a patient
export const deletePatient = (id: number) => {
  return client.delete(`/patients/${id}/`);
};