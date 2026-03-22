import { useEffect, useState } from "react";
import "./FormStyles.css"; // <- updated to shared form styles

interface Props {
  patient?: any;
  onSave: (data: any) => void;
  onCancel: () => void;
}

const PatientForm = ({ patient, onSave, onCancel }: Props) => {
  const [form, setForm] = useState({
    first_name: "",
    last_name: "",
    email: "",
    gender: "M",
    phone: "",
    profession: "",
    blood_group: "",
    emergency_contact_name: "",
    emergency_contact_number: "",
    address: "",
    allergies: "",
    medical_history: "",
    date_of_birth: "",
  });

  useEffect(() => {
    if (patient) {
      setForm({
        first_name: patient.first_name || "",
        last_name: patient.last_name || "",
        email: patient.email || "",
        gender: patient.gender || "M",
        phone: patient.phone || "",
        profession: patient.profession || "",
        blood_group: patient.blood_group || "",
        emergency_contact_name: patient.emergency_contact_name || "",
        emergency_contact_number: patient.emergency_contact_number || "",
        address: patient.address || "",
        allergies: patient.allergies || "",
        medical_history: patient.medical_history || "",
        date_of_birth: patient.date_of_birth || "",
      });
    }
  }, [patient]);

  const handleSubmit = () => {
    onSave(form);
  };

  return (
    <div className="form-overlay">
      <div className="form-container">
        <h3>{patient ? "Edit Patient" : "Add Patient"}</h3>

        <div className="form-grid">
          <input
            placeholder="First Name"
            value={form.first_name}
            onChange={(e) =>
              setForm({ ...form, first_name: e.target.value })
            }
          />

          <input
            placeholder="Last Name"
            value={form.last_name}
            onChange={(e) =>
              setForm({ ...form, last_name: e.target.value })
            }
          />

          <input
            placeholder="Email"
            value={form.email}
            onChange={(e) =>
              setForm({ ...form, email: e.target.value })
            }
          />

          <input
            type="date"
            placeholder="Date of Birth"
            value={form.date_of_birth}
            onChange={(e) =>
              setForm({ ...form, date_of_birth: e.target.value })
            }
          />

          <select
            value={form.gender}
            onChange={(e) =>
              setForm({ ...form, gender: e.target.value })
            }
          >
            <option value="M">Male</option>
            <option value="F">Female</option>
            <option value="O">Other</option>
          </select>

          <input
            placeholder="Phone"
            value={form.phone}
            onChange={(e) =>
              setForm({ ...form, phone: e.target.value })
            }
          />

          <input
            placeholder="Profession"
            value={form.profession}
            onChange={(e) =>
              setForm({ ...form, profession: e.target.value })
            }
          />

          <select
            value={form.blood_group}
            onChange={(e) =>
                setForm({ ...form, blood_group: e.target.value })
            }
            >
            <option value="">Select Blood Group</option>
            <option value="A+">A+</option>
            <option value="A-">A-</option>
            <option value="B+">B+</option>
            <option value="B-">B-</option>
            <option value="AB+">AB+</option>
            <option value="AB-">AB-</option>
            <option value="O+">O+</option>
            <option value="O-">O-</option>
          </select>

          <input
            placeholder="Emergency Contact Name"
            value={form.emergency_contact_name}
            onChange={(e) =>
              setForm({ ...form, emergency_contact_name: e.target.value })
            }
          />

          <input
            placeholder="Emergency Contact Number"
            value={form.emergency_contact_number}
            onChange={(e) =>
              setForm({ ...form, emergency_contact_number: e.target.value })
            }
          />
        </div>

        <textarea
          placeholder="Address"
          value={form.address}
          onChange={(e) =>
            setForm({ ...form, address: e.target.value })
          }
        />

        <textarea
          placeholder="Allergies"
          value={form.allergies}
          onChange={(e) =>
            setForm({ ...form, allergies: e.target.value })
          }
        />

        <textarea
          placeholder="Medical History"
          value={form.medical_history}
          onChange={(e) =>
            setForm({ ...form, medical_history: e.target.value })
          }
        />

        <div className="form-actions">
          <button className="save-btn" onClick={handleSubmit}>
            Save
          </button>

          <button className="cancel-btn" onClick={onCancel}>
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default PatientForm;