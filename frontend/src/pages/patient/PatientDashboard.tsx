
import Header from "../../components/Header";
import "../common/DashboardLayout.css";

const PatientDashboard = () => {

  return (
    <div className="dashboard-layout">
      <div className="sidebar" style={{ background: "#2563eb" }}>
        <h2>Patient</h2>
        <a href="#">My Records</a>
        <a href="#">Appointments</a>
      </div>

      <div className="main-content">
        <Header title="Patient Dashboard" />
        
        <div className="card">Upcoming Appointment: 22 March</div>
        <div className="card">Doctor: Dr. Ajit</div>
      </div>
    </div>
  );
};

export default PatientDashboard;