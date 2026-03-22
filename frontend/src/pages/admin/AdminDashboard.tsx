import { useState, useEffect } from "react";
import DoctorsPage from "./DoctorsPage";
import PatientsPage from "./PatientsPage";
import Header from "../../components/Header";
import { getDoctors } from "../../api/doctorService";
import { getPatients } from "../../api/patientService";
import "../common/DashboardLayout.css";

const AdminDashboard = () => {
  const [activePage, setActivePage] = useState("dashboard");
  const [totalDoctors, setTotalDoctors] = useState(0);
  const [totalPatients, setTotalPatients] = useState(0);

  // Dummy data for planning future features
  const [totalNurses] = useState(25);
  const [bedOccupancy] = useState(78); // %
  const [ambulanceBookings] = useState(4);
  const [appointmentsToday] = useState(10);
  const [emergencyVisits] = useState(2);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const doctorsRes = await getDoctors();
        const patientsRes = await getPatients();

        setTotalDoctors(doctorsRes.data.length);
        setTotalPatients(patientsRes.data.length);
      } catch (error) {
        console.error("Error fetching totals:", error);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="dashboard-layout">
      <div className="sidebar" style={{ background: "#4f46e5" }}>
        <h2>Admin</h2>
        <a onClick={() => setActivePage("dashboard")}>Home Page</a>
        <a onClick={() => setActivePage("doctors")}>Doctors</a>
        <a onClick={() => setActivePage("patients")}>Patients</a>
        <a href="#">Reports</a>
      </div>

      <div className="main-content">
        <Header title="Admin Dashboard" />

        {activePage === "dashboard" && (
          <>
            <div className="cards-container">
              {/* Real data */}
              <div className="card">Total Doctors: {totalDoctors}</div>
              <div className="card">Total Patients: {totalPatients}</div>

              {/* Dummy / planning data */}
              <div className="card">Total Nurses: {totalNurses}</div>
              <div className="card">Bed Occupancy: {bedOccupancy}%</div>
              <div className="card">Ambulance Bookings: {ambulanceBookings}</div>
              <div className="card">Appointments Today: {appointmentsToday}</div>
              <div className="card">Emergency Visits: {emergencyVisits}</div>
            </div>

            {/* Quick action buttons */}
            <div className="quick-actions">
              <button className="action-btn">Add Patient</button>
              <button className="action-btn">Schedule Appointment</button>
              <button className="action-btn">Book Ambulance</button>
              <button className="action-btn">Generate Report</button>
            </div>
          </>
        )}

        {activePage === "doctors" && <DoctorsPage />}
        {activePage === "patients" && <PatientsPage />}
      </div>
    </div>
  );
};

export default AdminDashboard;