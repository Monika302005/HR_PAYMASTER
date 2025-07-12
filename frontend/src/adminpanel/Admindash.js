import React, { useEffect, useState } from 'react';
import Adminsidenav from '../components/Adminsidenav';
import img from "../images/b-5.jpg";
import 'bootstrap/dist/css/bootstrap.min.css'; 
import Adminnav from "../components/Adminnav";
import { useNavigate } from 'react-router-dom';

function Admindash() {
    const [users, setUsers] = useState([]);
    const [usercount, setusercount] = useState(0);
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
    const validate = ()=>{
        const storedUser = localStorage.getItem('useradmin');
        if (!storedUser) {
          navigate('/Adminlogin');
        } 
    }
    useEffect(() => {
        validate();
        fetchUsers();
    }, []);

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
                    <Adminsidenav usercount={usercount} />
                </div>

                <div className="col-12 col-md-2 p-0 d-md-none">
                    <div className="collapse" id="sidenavCollapse" style={{ backgroundColor: "#626262" }}>
                        <Adminsidenav usercount={usercount} />
                    </div>
                </div>

                <div className="col-12 col-md-10 p-0" style={{
                    backgroundImage: `url(${img})`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    backgroundRepeat: "repeat",
                    height: "100%",
                }}>
                    <div className="container mt-5">
                        <div className="row">
                            <div className="col-12">
                                <div className="d-md-flex flex-wrap justify-content-md-start justify-content-center">
                                    <div className="col-md-4 col-11 m-auto mb-5 d-flex justify-content-center">
                                        <div className="card text-center w-100">
                                            <div className="card-body">
                                                <h5 className="card-title">View All Users</h5>
                                                <p className="card-text">Manage all registered users.</p>
                                                <a href="/viewalluser" className="btn btn-primary">Go to users</a>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="col-md-4 col-11 m-auto mb-5 d-flex justify-content-center">
                                        <div className="card text-center w-100">
                                            <div className="card-body">
                                                <h5 className="card-title">Pending Queries</h5>
                                                <p className="card-text">Review and address pending queries.</p>
                                                <a href="/handelpenquery" className="btn btn-warning">Go to Pending</a>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="col-md-4 col-11 m-auto mb-5 d-flex justify-content-center">
                                        <div className="card text-center w-100">
                                            <div className="card-body">
                                                <h5 className="card-title">Processing Queries</h5>
                                                <p className="card-text">Monitor queries currently in progress.</p>
                                                <a href="/handelproquery" className="btn btn-info">Go to In-Process</a>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="col-md-4 col-11 m-auto mb-5 d-flex justify-content-center">
                                        <div className="card text-center w-100">
                                            <div className="card-body">
                                                <h5 className="card-title">Completed Queries</h5>
                                                <p className="card-text">View all queries that are completed.</p>
                                                <a href="/handelcomquery" className="btn btn-success">Go to Completed</a>
                                            </div>
                                        </div>
                                    </div>
                                </div>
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
    );
}

export default Admindash;
