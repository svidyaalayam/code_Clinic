import Header from "../../components/Header";
import "../common/DashboardLayout.css";

const DoctorDashboard = () => {


  return (
    <div className="dashboard-layout">
      <div className="sidebar" style={{ background: "#16a34a" }}>
        <h2>Doctor</h2>
        <a href="#">My Patients</a>
        <a href="#">Appointments</a>
      </div>

      <div className="main-content">
        <Header title="Doctor Dashboard" />

        <div className="card">Patients Assigned: 25</div>
        <div className="card">Today's Appointments: 6</div>
      </div>
    </div>
  );
};

export default DoctorDashboard;