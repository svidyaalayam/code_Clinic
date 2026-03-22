import { useEffect, useState } from "react";
import { getPatients, deletePatient, createPatient, updatePatient } from "../../api/patientService";
import "./PageStyles.css"; // <- updated import

import PatientForm from "./PatientForm";

const PatientsPage = () => {
  const [patients, setPatients] = useState<any[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editingPatient, setEditingPatient] = useState<any | null>(null);

  const loadPatients = async () => {
    const res = await getPatients();
    setPatients(res.data);
  };

  useEffect(() => {
    loadPatients();
  }, []);

  const handleAdd = () => {
    setEditingPatient(null);
    setShowForm(true);
  };

  const handleEdit = (patient: any) => {
    setEditingPatient(patient);
    setShowForm(true);
  };

  const handleSave = async (data: any) => {
    if (editingPatient) {
      await updatePatient(editingPatient.id, data);
    } else {
      await createPatient(data);
    }

    setShowForm(false);
    loadPatients();
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Delete this patient?")) return;
    await deletePatient(id);
    loadPatients();
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <h2>Patients</h2>
        <button className="add-btn" onClick={handleAdd}>
          + Add Patient
        </button>
      </div>

      <table className="page-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Gender</th>
            <th>Phone</th>
            <th>Profession</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {patients.map((p) => (
            <tr key={p.id}>
              <td>{p.first_name} {p.last_name}</td>
              <td>{p.gender}</td>
              <td>{p.phone}</td>
              <td>{p.profession}</td>
              <td>
                <button className="edit-btn" onClick={() => handleEdit(p)}>
                  Edit
                </button>
                <button 
                  className="delete-btn"
                  onClick={() => handleDelete(p.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {showForm && (
        <PatientForm
          patient={editingPatient}
          onSave={handleSave}
          onCancel={() => setShowForm(false)}
        />
      )}
    </div>
  );
};

export default PatientsPage;