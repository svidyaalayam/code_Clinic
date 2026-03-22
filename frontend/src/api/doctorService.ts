import client from "./client";

export const getDoctors = () => {
  return client.get("/doctors/");
};
export const getSpecializations = () => client.get("/doctors/specializations/");
export const createDoctor = (data: any) => {
  return client.post("/doctors/", data);
};

export const updateDoctor = (id: number, data: any) => {
  return client.put(`/doctors/${id}/`, data);
};

export const deleteDoctor = (id: number) => {
  return client.delete(`/doctors/${id}/`);
};