import { useEffect, useState } from "react";
import { getSpecializations } from "../../api/doctorService";
import "./FormStyles.css"; // <- updated to shared form styles

interface Props {
  doctor?: any;
  onSave: (data: any) => void;
  onCancel: () => void;
}

const DoctorForm = ({ doctor, onSave, onCancel }: Props) => {
  const [specializations, setSpecializations] = useState<any[]>([]);
  const [selectedSpecs, setSelectedSpecs] = useState<number[]>([]);

  const [form, setForm] = useState({
    first_name: "",
    last_name: "",
    email: "",
    gender: "M",
    phone: "",
    qualification: "",
    address: "",
  });

  useEffect(() => {
    loadSpecializations();

    if (doctor) {
      setForm({
        first_name: doctor.first_name,
        last_name: doctor.last_name,
        email: doctor.email,
        gender: doctor.gender,
        phone: doctor.phone,
        qualification: doctor.qualification,
        address: doctor.address,
      });

      setSelectedSpecs(doctor.specializations || []);
    }
  }, [doctor]);

  const loadSpecializations = async () => {
    const res = await getSpecializations();
    setSpecializations(res.data);
  };

  const toggleSpec = (id: number) => {
    if (selectedSpecs.includes(id)) {
      setSelectedSpecs(selectedSpecs.filter((s) => s !== id));
    } else {
      setSelectedSpecs([...selectedSpecs, id]);
    }
  };

  const handleSubmit = () => {
    onSave({
      ...form,
      specializations: selectedSpecs,
    });
  };

  return (
    <div className="form-overlay">
      <div className="form-container">
        <h3>{doctor ? "Edit Doctor" : "Add Doctor"}</h3>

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
            placeholder="Qualification"
            value={form.qualification}
            onChange={(e) =>
              setForm({ ...form, qualification: e.target.value })
            }
          />
        </div>

        <label className="section-label">Specializations</label>

        <div className="chips-container">
          {specializations.map((spec) => (
            <div
              key={spec.id}
              className={
                selectedSpecs.includes(spec.id)
                  ? "chip selected"
                  : "chip"
              }
              onClick={() => toggleSpec(spec.id)}
            >
              {spec.name}
            </div>
          ))}
        </div>

        <textarea
          placeholder="Address"
          value={form.address}
          onChange={(e) =>
            setForm({ ...form, address: e.target.value })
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

export default DoctorForm;