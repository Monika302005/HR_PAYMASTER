import React, { useState, useEffect } from 'react';
import Adminsidenav from '../components/Adminsidenav';
import { useNavigate } from 'react-router-dom';
import img from "../images/b-5.jpg";
import Adminnav from '../components/Adminnav';

const AttendanceManagement = () => {
  const [users, setUsers] = useState([]);
  const [attendance, setAttendance] = useState([]);
  const [formData, setFormData] = useState({
    employeeId: '',
    date: '',
    status: 'Absent'
  });
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const navigate = useNavigate();

  const validate = () => {
    const storedUser = localStorage.getItem('useradmin');
    if (!storedUser) {
      navigate('/Adminlogin');
    }
  };

  const fetchUsers = async () => {
    try {
      const res = await fetch('http://localhost:8000/');
      const data = await res.json();
      const activeUsers = data.filter(user => user.status === 'u');
      setUsers(activeUsers);
    } catch (error) {
      console.error('Error fetching users:', error);
    }
  };

  const fetchAttendance = async () => {
    try {
      const res = await fetch('http://localhost:8000/api/attendance');
      const data = await res.json();
      console.log(data)
      setAttendance(data);
    } catch (error) {
      console.error('Error fetching attendance:', error);
    }
  };

  useEffect(() => {
    validate();
    fetchUsers();
    fetchAttendance();
  }, []);

  const handleInput = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleAdd = () => {
    setFormData({ employeeId: '', date: '', status: 'Absent' });
    setShowForm(true);
    setEditingId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        const res = await fetch(`http://localhost:8000/api/attendance/${editingId}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData)
        });
        if (res.ok) {
          fetchAttendance();
          setShowForm(false);
          setEditingId(null);
        }
      } else {
        const res = await fetch('http://localhost:8000/api/attendance', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData)
        });
        if (res.ok) {
          const newEntry = await res.json();
          setAttendance([...attendance, newEntry]);
          setShowForm(false);
        }
      }
    } catch (error) {
      console.error('Error saving attendance:', error);
    }
  };

  const handleEdit = (att) => {
    setFormData({
      employeeId: att.employeeId?._id || att.employeeId,
      date: att.date,
      status: att.status
    });
    setShowForm(true);
    setEditingId(att._id);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this record?')) return;
    try {
      const res = await fetch(`http://localhost:8000/api/attendance/${id}`, {
        method: 'DELETE'
      });
      if (res.ok) {
        setAttendance(attendance.filter(a => a._id !== id));
      }
    } catch (error) {
      console.error('Error deleting attendance:', error);
    }
  };

  const getUserName = (employeeId) => {
    const user = users.find(u => u._id === employeeId._id);
    return user ? `${user.firstname} ${user.lastname}` : 'N/A';
  };

  return (
    <div className="w-100" style={{ height: '100vh', overflowX: "hidden" }}>
      {/* Header */}
      <div className="row" style={{ height: "10%", backgroundColor: "#343a40", position: 'relative' }}>
        <div className="col-12 text-light py-2" style={{ marginLeft: '2rem' }}>
          <div className="d-lg-block d-none mt-3"><Adminnav /></div>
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

      {/* Body */}
      <div className="row" style={{ height: "90%" }}>
        <div className="col-12 col-md-2 p-0 d-md-block d-none" style={{ backgroundColor: "#757575", height: "100%" }}>
          <Adminsidenav />
        </div>
        <div className="col-12 col-md-2 p-0 d-md-none">
          <div className="collapse" id="sidenavCollapse" style={{ backgroundColor: "#626262" }}>
            <Adminsidenav />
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
            <h2 className="mb-4 text-center">Attendance Management</h2>
            <div className="text-end mb-3">
              <button className="btn btn-primary" onClick={handleAdd}>Add Attendance</button>
            </div>

            {showForm && (
              <form className="row g-3 mb-4" onSubmit={handleSubmit}>
                <div className="col-md-4">
                  <select name="employeeId" className="form-select" value={formData.employeeId} onChange={handleInput} required>
                    <option value="">Select Employee</option>
                    {users.map(user => (
                      <option key={user._id} value={user._id}>{user.firstname} {user.lastname}</option>
                    ))}
                  </select>
                </div>
                <div className="col-md-3">
                  <input type="date" className="form-control" name="date" value={formData.date} onChange={handleInput} required />
                </div>
                <div className="col-md-2">
                  <select name="status" className="form-select" value={formData.status} onChange={handleInput}>
                    <option value="Present">Present</option>
                    <option value="Absent">Absent</option>
                    <option value="Leave">Leave</option>
                  </select>
                </div>
                <div className="col-md-3 d-flex gap-2">
                  <button type="submit" className="btn btn-success">{editingId ? 'Update' : 'Add'}</button>
                  <button type="button" className="btn btn-secondary" onClick={() => {
                    setShowForm(false);
                    setEditingId(null);
                  }}>Cancel</button>
                </div>
              </form>
            )}

            <table className="table table-bordered table-striped">
              <thead className="table-dark">
                <tr>
                  <th>Employee Name</th>
                  <th>Date</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {attendance.map(a => (
                  <tr key={a._id}>
                    <td>{getUserName(a.employeeId)}</td>
                    <td>{a.date}</td>
                    <td>{a.status}</td>
                    <td>
                      <button className="btn btn-sm btn-warning me-2" onClick={() => handleEdit(a)}>Edit</button>
                      <button className="btn btn-sm btn-danger" onClick={() => handleDelete(a._id)}>Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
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

export default AttendanceManagement;
