import { useState, useEffect } from "react";
import "./DoctorCalendarPage.css";

interface AppointmentStatus {
  date: string;
  status: "available" | "fully_booked" | "holiday";
}

interface DoctorCalendarPageProps {
    doctor: any;
  onClose: () => void;
}

const DoctorCalendarPage: React.FC<DoctorCalendarPageProps> = ({ doctor, onClose }) => {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [appointments, setAppointments] = useState<AppointmentStatus[]>([]);

  useEffect(() => {
    const dummyData: AppointmentStatus[] = [
      { date: "2026-03-01", status: "available" },
      { date: "2026-03-02", status: "fully_booked" },
      { date: "2026-03-03", status: "holiday" },
      { date: "2026-03-05", status: "available" },
      { date: "2026-03-10", status: "fully_booked" },
      { date: "2026-03-15", status: "holiday" },
    ];
    setAppointments(dummyData);
  }, [currentMonth]);

  const endOfMonth = new Date(
    currentMonth.getFullYear(),
    currentMonth.getMonth() + 1,
    0
  );

  const days = [];
  for (let d = 1; d <= endOfMonth.getDate(); d++) {
    const dateStr = `${currentMonth.getFullYear()}-${String(
      currentMonth.getMonth() + 1
    ).padStart(2, "0")}-${String(d).padStart(2, "0")}`;

    const appt = appointments.find((a) => a.date === dateStr);

    days.push({
      day: d,
      status: appt ? appt.status : "available",
    });
  }

  const prevMonth = () =>
    setCurrentMonth(
      new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1)
    );

  const nextMonth = () =>
    setCurrentMonth(
      new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1)
    );

  return (
    <div className="calendar-overlay">
      <div className="calendar-container">
        
        <div className="calendar-top">
            <div>
                <h2>Doctor Appointments Calendar</h2>
                <div className="doctor-name">
                Dr. {doctor.first_name} {doctor.last_name}
                </div>
            </div>

            <button className="cancel-btn" onClick={onClose}>
                Cancel
            </button>
        </div>

        <div className="calendar-header">
          <button onClick={prevMonth}>◀</button>
          <h3>
            {currentMonth.toLocaleString("default", {
              month: "long",
              year: "numeric",
            })}
          </h3>
          <button onClick={nextMonth}>▶</button>
        </div>

        <div className="calendar-grid">
          {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
            <div key={d} className="calendar-day-header">
              {d}
            </div>
          ))}

          {days.map((d, index) => (
            <div
              key={index}
              className={`calendar-day ${d.status}`}
              title={d.status.replace("_", " ")}
            >
              {d.day}
            </div>
          ))}
        </div>

        <div className="legend">
          <div><span className="available"></span> Available</div>
          <div><span className="fully_booked"></span> Fully Booked</div>
          <div><span className="holiday"></span> Holiday</div>
        </div>

      </div>
    </div>
  );
};

export default DoctorCalendarPage;