import React, { useEffect, useState } from 'react'
import Adminnav from '../components/Adminnav'
import Adminsidenav from '../components/Adminsidenav'
import img from "../images/b-5.jpg";
import DataTable from 'datatables.net-react';
import DT from 'datatables.net-dt';
import $ from 'jquery';
import 'datatables.net-dt/js/dataTables.dataTables';  // Core DataTables JS
import 'datatables.net-dt/css/dataTables.dataTables.css';  // DataTables styling
import { useNavigate } from 'react-router-dom';
function HandelSal() {
    DataTable.use(DT);
        const [users, setUsers] = useState([]);
        const [usercount, setusercount] = useState(0);
        const [sall, setSall] = useState([]);
        const [eid , setEid] = useState("");
        const [sal , setSal] = useState("");
        const [month , setMonth] = useState("");
        const [date , setDate] = useState("");
        const [isEditMode, setIsEditMode] = useState(false);
const [editId, setEditId] = useState(null);
        const navigate = useNavigate();
        const fetchUsers = async () => {
            try {
                const response = await fetch("http://localhost:8000/");
                const data = await response.json();
                setUsers(data);
                setusercount(data.length);
            } catch (error) {
                alert("Error fetching users")
                // console.error("Error fetching users:", error);
            }
        };
    

        const addsal =async (e)=>{
            e.preventDefault();
            try{
            const salary = {eid,'salary':sal,month,date,'status':'u'};
             var res = await fetch('http://localhost:8000/sal',{
                method: 'POST',
            headers: {
                "Content-Type": "application/json",
                },
            body: JSON.stringify(salary)
             });
             const result = await res.json();
             if (result.msg === "Success") {
                alert("Salary Added Success 😉");
                setEid("");
                setSal("");
                setMonth("");
                setDate("");
                
                fetchUsers();
                    getsal();
              } else {
                alert("Something Went Wrong 🥲 ");
              }
            } catch (error) {
              console.error('Error during fetch:', error);
            }

        }
        const sendsal =async (e)=>{
            try{
               var send={"status":"s"};
             var res = await fetch(`http://localhost:8000/sal/send/${e}`,{
                method: 'PATCH',
            headers: {
                "Content-Type": "application/json",
                },
                body: JSON.stringify(send)
             });
             const result = await res.json();
             if (result.msg === "Success") {
                alert("Salary Sended Success 😉");
                
                fetchUsers();
                    getsal();
              } else {
                alert("Something Went Wrong 🥲 ");
              }
            } catch (error) {
              console.error('Error during fetch:', error);
            }

        }
        const getsal = async () => {
            try {
                const response = await fetch("http://localhost:8000/sal/getsal");
                const data = await response.json();
                setSall(data.sal);
            } catch (error) {
                alert("Error fetching users")
                // console.error("Error fetching users:", error);
            }
        };


        const editsal = async (salId,e) => {
            e.preventDefault()
            const salary = { eid, salary: sal, month, date };
            try {
                const res = await fetch(`http://localhost:8000/sal/edit/${salId}`, {
                    method: 'PATCH',
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify(salary)
                });
                const result = await res.json();
                if (result.msg === "Success") {
                    alert("Salary Updated Successfully ✅");
                    setEid(""); setSal(""); setMonth(""); setDate("");
                    setIsEditMode(false);
                    fetchUsers();
                    getsal();
                } else {
                    alert("Error updating salary ❌");
                }
            } catch (error) {
                console.error("Edit error:", error);
            }
        };
        
        const deletesal = async (salId) => {
            if (!window.confirm("Are you sure to delete?")) return;
            try {
                const res = await fetch(`http://localhost:8000/sal/delete/${salId}`, {
                    method: 'DELETE',
                });
                const result = await res.json();
                if (result.msg === "Success") {
                    alert("Salary Deleted Successfully 🗑️");
                    fetchUsers();
                    getsal();
                } else {
                    alert("Error deleting salary ❌");
                }
            } catch (error) {
                console.error("Delete error:", error);
            }
        };
        
        const validate = ()=>{
            const storedUser = localStorage.getItem('useradmin');
            if (!storedUser) {
              navigate('/Adminlogin');
            } 
          }

        


        useEffect(() => {
            validate();
            fetchUsers();
            getsal();
        }, []);

        useEffect(() => {
            if ($.fn.dataTable.isDataTable('#salaryTable')) {
              $('#salaryTable').DataTable().destroy();
            }
          
            if (sall.length > 0) {
              setTimeout(() => {
                $('#salaryTable').DataTable();
              }, 100);
            }
          }, [sall]);


  return (
    <div className="w-100" style={{ height: '100vh', overflowX: "hidden" }}>
    <div className="row" style={{ height: "10%", backgroundColor: "#343a40", position: 'relative' }}>
    <div className="col-12 text-light py-2" style={{marginLeft:'2rem'}}>
    <div className="d-lg-block d-none mt-3 "><Adminnav/></div>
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
        <div className="col-12 col-md-2 p-0 d-md-block d-none" style={{ backgroundColor: "#757575", height: "100%", overflow: "hidden" }}>
            <Adminsidenav  />
        </div>

        <div className="col-12 col-md-2 p-0 d-md-none">
            <div className="collapse" id="sidenavCollapse" style={{ backgroundColor: "#626262" }}>
                <Adminsidenav  />
            </div>
        </div>

        <div className="col-12 col-md-10 p-0" style={{
            backgroundImage: `url(${img})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "repeat",
            height: "100%",
            overflow:"auto"
        }}>
            <div className="container mt-5">
                <div className="row">
                    <div className="col-12 text-center">
                      <form method='post' onSubmit={(e) => isEditMode ? editsal(editId, e) : addsal(e)} className="w-75 mx-auto my-4 p-4 rounded-4 shadow-lg">
                            <h4 className='text-center'>Add Salary</h4>
                            <br/>
                            <br/>
                            <div className="row">
                                <div className="col">
                                    <label htmlFor="" className='form-label'>Select Employee</label>
                                    <select value={eid} onChange={(e)=>{setEid(e.target.value)}} className='form-control'>
                                        <option value="">--Select Employee</option>
                                        {users?.map((u,i)=>(
                                        <option key={i} value={u._id}>{u.firstname+" "+u.lastname}</option>
                                        ))}
                                    </select>
                                </div>
                                <div className="col">
                                    <label htmlFor="" className='form-label'>Enter Salary : </label>
                                    <input type="text" onChange={(e)=>{setSal(e.target.value)}} value={sal} className="form-control" />
                                </div>
                            </div>
                            <div className="row">
                                <div className="col">
                                    <label htmlFor="" className='form-label'>Month : </label>
                                    <input type="month" className="form-control" onChange={(e)=>{setMonth(e.target.value)}} value={month} />
                                </div>
                                <div className="col">
                                    <label htmlFor="" className='form-label'>Date of Issue  : </label>
                                    <input type="date" className="form-control" onChange={(e)=>{setDate(e.target.value)}} value={date} />
                                </div>
                                <div className="row mt-5">
                                    <div className="col text-center">
                                    <input type="submit" value={isEditMode ? "Update Salary" : "Add Salary"} className="btn btn-outline-danger" />

                                    </div>
                                </div>
                            </div>
                      </form>
                    </div>
                </div>
                <div className="row">
                    <div className="col-sm-10 mx-auto my-4 table-responsive">
                        <h4 className='my-4 text-center'>All Salary</h4>
                        <table className='table display' id='salaryTable' >
                            <thead>
                                <tr>
                                    <th>Sno.</th>
                                    <th>Employee Name</th>
                                    <th>Salary</th>
                                    <th>Issue Date</th>
                                    <th>Month</th>
                                    <th >Send</th>
                                    <th >Edit</th>
                                    <th >Delete</th>
                                </tr>
                            </thead>
                            <tbody>
                                {sall?.map((s,i)=>(
                                    <tr key={s._id}>
                                    <td>{i+1}</td>
                                    
                                    <td>
                                    {(() => {
                                    const emp = users.find(u => u._id === s.eid);
                                    return emp ? `${emp.firstname} ${emp.lastname}` : 'N/A';
                                     })()}
                                    </td>
                                    <td>{s.salary}</td>
                                    <td>{s.date}</td>
                                    <td>{s.month}</td>
                                    <td>
                                        {s.status==='u'?<button onClick={()=>{sendsal(s._id)}} className='btn btn-primary' >Send</button>:"Sended"}
                                    </td>
                                    <td>
    {s.status === 'u' ?
        <button className='btn btn-warning' onClick={() => {
            setIsEditMode(true);
            setEditId(s._id);
            setEid(s.eid);
            setSal(s.salary);
            setMonth(s.month);
            setDate(s.date);
        }}>
            <i className="fa fa-edit"></i>
        </button> : "-"
    }
</td>
<td>
    {s.status === 'u' ?
        <button className='btn btn-danger' onClick={() => deletesal(s._id)}>
            <i className="fa fa-trash"></i>
        </button> : "-"
    }
</td>

                                </tr>
                                ))}
                                
                            </tbody>
                        </table>
                    </div>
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
        @media (max-width: 767px) {
            .card {
                margin-left: 10px;
                margin-right: 10px;
            }
        }
          @media (min-width: 768px) {
            .card {
                margin-left: 20px;
                margin-right: 20px;
            }
        }
    `}</style>
</div>
  )
}

export default HandelSal