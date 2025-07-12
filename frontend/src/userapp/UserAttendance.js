import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import img from "../images/b-5.jpg";
import axios from 'axios';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import Topnav from '../components/Topnav';
import Sidenav from '../components/Sidenav';

const UserAttendance = () => {
  const [attendanceRecords, setAttendanceRecords] = useState([]);
  const [attendanceAnalytics, setAttendanceAnalytics] = useState({ Present: 0, Absent: 0, Leave: 0 });
  const [userData, setUserData] = useState({});
  const navigate = useNavigate();

  // Fetch User Data
  const fetchUserData = async () => {
    const user = localStorage.getItem('user');
    if (!user) {
      navigate('/Login');
    }
    setUserData(user);
  };

  // Fetch Attendance Data from Backend
  const fetchUserAttendance = async (userId) => {
    try {
      const response = await axios.get(`http://localhost:8000/api/attendance/user/${userId}`);
      setAttendanceRecords(response.data);
        console.log(`http://localhost:8000/api/attendance/user/${userId}`);
      // Update attendance analytics
      const analytics = response.data.reduce(
        (acc, record) => {
          acc[record.status]++;
          return acc;
        },
        { Present: 0, Absent: 0, Leave: 0 }
      );
      setAttendanceAnalytics(analytics);
    } catch (error) {
      console.error('Error fetching user attendance:', error);
    }
  };
  
  // Use this function in the useEffect hook
  useEffect(() => {
    fetchUserData();
      fetchUserAttendance(localStorage.getItem('user'));  // Pass userData._id to fetch specific user's attendance

  }, [userData]);
  


  const data = [
    { name: 'Present', value: attendanceAnalytics.Present, color: '#6a4ff2' },
    { name: 'Absent', value: attendanceAnalytics.Absent, color: '#dc3545' },
    { name: 'Leave', value: attendanceAnalytics.Leave, color: '#ffc107' },
  ];

  return (
    <div className="w-100" style={{ height: '100vh', overflowX: "hidden" }}>
      <div className="row" style={{ height: "10%", backgroundColor: "#343a40", position: 'relative' }}>
        <div className="col-12 text-light py-2" style={{ marginLeft: '2rem' }}>
          <div className="d-lg-block d-none mt-3"><Topnav /></div>
          <button className="btn btn-light d-md-none" type="button" data-bs-toggle="collapse" data-bs-target="#sidenavCollapse" aria-expanded="false" aria-controls="sidenavCollapse" style={{
            background: 'transparent',
            border: 'none',
            position: 'absolute',
            top: '50%',
            right: '1rem',
            transform: 'translateY(-50%)'
          }}>
            <div className="hamburger-icon">
              <div className="line"></div>
              <div className="line"></div>
              <div className="line"></div>
            </div>
          </button>
        </div>
      </div>

      <div className="row" style={{ height: "90%" }}>
        <div className="col-12 col-md-2 p-0 d-md-block d-none" style={{ backgroundColor: "#757575", height: "100%" }}>
          <Sidenav />
        </div>
        <div className="col-12 col-md-2 p-0 d-md-none">
          <div className="collapse" id="sidenavCollapse" style={{ backgroundColor: "#626262" }}>
            <Sidenav />
          </div>
        </div>

        <div className="col-12 col-md-10 p-0" style={{
          backgroundImage: `url(${img})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          height: "100%",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}>

          <div className="attendance-container bg-light p-4 rounded" style={{ width: "90%", maxHeight: "90%", overflowY: "auto" }}>
            <h2 className="mb-4 text-center">Attendance Tracking</h2>

            {/* Attendance Analytics */}
            <div className="analytics-container slide-in-bottom">
              <h3>Attendance Summary</h3>
              <div className="attendance-summary">
                <div className="attendance-card">
                  <h4>Total Present</h4>
                  <p>{attendanceAnalytics.Present}</p>
                </div>
                <div className="attendance-card">
                  <h4>Total Absent</h4>
                  <p>{attendanceAnalytics.Absent}</p>
                </div>
                <div className="attendance-card">
                  <h4>Total Leave</h4>
                  <p>{attendanceAnalytics.Leave}</p>
                </div>
              </div>
            </div>

            {/* Pie Chart for Attendance Analytics */}
            <div className="attendance-chart-container">
              <h3>Attendance Status Breakdown</h3>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={data}
                    dataKey="value"
                    nameKey="name"
                    innerRadius="40%"
                    outerRadius="80%"
                    paddingAngle={5}
                  >
                    {data.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
            </div>

            {/* Detailed Attendance Records */}
            <div className="attendance-records">
              <h3>Detailed Attendance Records</h3>
              <table className="attendance-table table">
                <thead>
                  <tr>
                    <th>Date</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {attendanceRecords.map((record, index) => (
                    <tr key={index}>
                      <td>{record.date}</td>
                      <td>{record.status}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

          </div>

        </div>
      </div>

      <style>{`
        .hamburger-icon {
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          width: 24px;
          height: 18px;
        }
        .hamburger-icon .line {
          background-color: white;
          height: 3px;
          width: 100%;
          border-radius: 3px;
        }
      `}</style>
    </div>
  );
};

export default UserAttendance;
