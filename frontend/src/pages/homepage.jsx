import React from "react";
import Navbar from "../components/navbar";
import "../App.css";

const Home = () => {
  return (
    <>
      <Navbar />

      <section className="home">
        <div className="home-hero">
          <h1>Employee Management System</h1>
          <p>
            Manage employee leaves, approvals, and work records efficiently with
            a secure and modern platform.
          </p>

          
        </div>

        <div className="home-features">
          <div className="feature-card">
            <h3>Apply for Leave</h3>
            <p>Employees can request leave with real-time status tracking.</p>
          </div>

          <div className="feature-card">
            <h3>Admin Approval</h3>
            <p>Admins can approve or reject leave requests easily.</p>
          </div>

          <div className="feature-card">
            <h3>Secure Access</h3>
            <p>Role-based login for employees and administrators.</p>
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;









// import React, { useNavigate } from 'react';
// import Navbar from '../components/navbar';


// const Home = () => {
//     return (
//         <>
//             <Navbar />
//             <h1>Welcome to the Home page</h1>
            
//         </>
//     )
// }

// export default Home;