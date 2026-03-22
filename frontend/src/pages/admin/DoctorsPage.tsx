import { useEffect, useState } from "react";
import { getDoctors, deleteDoctor, createDoctor, updateDoctor } from "../../api/doctorService";
import "./PageStyles.css"; // <- updated import

import DoctorForm from "./DoctorForm";
import DoctorCalendarPage from "./DoctorCalendarPage";

const DoctorsPage = () => {
  const [doctors, setDoctors] = useState<any[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editingDoctor, setEditingDoctor] = useState<any | null>(null);
  const [selectedDoctor, setSelectedDoctor] = useState<any | null>(null);


  const loadDoctors = async () => {
    const res = await getDoctors();
    setDoctors(res.data);
  };

  useEffect(() => {
    loadDoctors();
  }, []);

  const handleAdd = () => {
    setEditingDoctor(null);
    setShowForm(true);
  };

  const handleEdit = (doctor: any) => {
    setEditingDoctor(doctor);
    setShowForm(true);
  };

  const handleSave = async (data: any) => {
    if (editingDoctor) {
      await updateDoctor(editingDoctor.id, data);
    } else {
      await createDoctor(data);
    }

    setShowForm(false);
    loadDoctors();
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Delete this doctor?")) return;
    await deleteDoctor(id);
    loadDoctors();
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <h2>Doctors</h2>
        <button className="add-btn" onClick={handleAdd}>
          + Add Doctor
        </button>
      </div>

      <table className="page-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Gender</th>
            <th>Qualification</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {doctors.map((d) => (
            <tr key={d.id}>
              <td>{d.first_name} {d.last_name}</td>
              <td>{d.gender}</td>
              <td>{d.qualification}</td>
              <td>
                <button className="edit-btn" onClick={() => handleEdit(d)}>
                  Edit
                </button>
                <button 
                  className="delete-btn"
                  onClick={() => handleDelete(d.id)}
                >
                  Delete
                </button>
                <button className="calendar-btn" onClick={() => setSelectedDoctor(d)}>Calendar</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {showForm && (
        <DoctorForm
          doctor={editingDoctor}
          onSave={handleSave}
          onCancel={() => setShowForm(false)}
        />
      )}

      {selectedDoctor && (
        <DoctorCalendarPage
          doctor={selectedDoctor}
          onClose={() => setSelectedDoctor(null)}
        />
      )}

    </div>
  );
};

export default DoctorsPage;