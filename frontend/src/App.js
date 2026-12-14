import "bootstrap/dist/css/bootstrap.min.css";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./components/Home";
import Company from "./components/Company";
import Career from "./components/Career";
import Contact from "./components/Contact";
import Registration from "./components/Registration";
import Login from "./components/Login";
import Admin from "./adminpanel/Admin";
import Userdashboard from "./userapp/Userdashboard";
import "./App.css";
import EditProfile from "./components/Editprofile";
import Addquery from "./components/Addquery";
import ViewPenQuery from "./userapp/ViewPenQuery";
import ViewProQuery from "./userapp/ViewProQuery";
import ViewComQuery from "./userapp/ViewComQuery";
import HandelComQuery from "./adminpanel/HandelComQuery";
import HandelPenQuery from "./adminpanel/HandelPenQuery";
import HandelProQuery from "./adminpanel/HandelProQuery";
import Admindash from "./adminpanel/Admindash";
import Editquery from "./components/Editquery";
import Viewalluser from "./adminpanel/Viewalluser";
import ServiceNav from "./components/ServiceNav";
import Topnav from "./components/Topnav";
import HandelSal from "./adminpanel/HandelSal";
import ViewSal from "./userapp/ViewSal";
import Error from "./components/Error";
import ViewallFeedback from "./adminpanel/ViewallFeedback";
import LearnMore from "./components/LearnMore";
import AttendanceManagement from "./adminpanel/AttendanceManagement";
import UserAttendance from "./userapp/UserAttendance";
function App() {
  document.body.style.background = "#fff "; 

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/adminlogin" element={<Admin />} />
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<Company />} />
        <Route path="/services" element={<ServiceNav/>} />
        <Route path="/career" element={<Career />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/registration" element={<Registration />} />
        <Route path="/login" element={<Login />} />
        <Route path="/userdash" element={<Userdashboard />} />
        <Route path="/editprofile" element={<EditProfile />} />
        <Route path="/addquery" element={<Addquery />} />
        <Route path="/viewpenquery" element={<ViewPenQuery />} />
        <Route path="/viewproquery" element={<ViewProQuery />} />
        <Route path="/viewcomquery" element={<ViewComQuery />} />
        <Route path="/viewfeedback" element={<ViewallFeedback />} />
        <Route path="/admindash" element={<Admindash />} />
        <Route path="/handelcomquery" element={<HandelComQuery />} />
        <Route path="/handelsal" element={<HandelSal />} />
        <Route path="/handelpenquery" element={<HandelPenQuery />} />
        <Route path="/handelproquery" element={<HandelProQuery />} />
        <Route path="/adattendance" element={<AttendanceManagement />} />
        <Route path="/uattendance" element={<UserAttendance />} />
        <Route path="/editquery/:id" element={<Editquery />} />
        <Route path="/viewalluser" element={<Viewalluser />} />
        <Route path="/viewsal" element={<ViewSal />} />
        <Route path="/topnav" element={<Topnav />} />
        <Route path="/Learn" element={<LearnMore />} />
        <Route path="/:a" element={<Error />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
