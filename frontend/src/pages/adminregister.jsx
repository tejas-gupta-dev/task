import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import Navbar from "../components/navbar";

const AdminRegister = () => {
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const res = await axios.post(
      "http://localhost:3000/api/admin/register",
      {
        name: e.target.name.value,
        email: e.target.email.value,
        password: e.target.password.value,
        department: e.target.department.value,
      },
      { withCredentials: true }
    );

    localStorage.setItem(
      "auth",
      JSON.stringify({
        token: res.data.token,
        user: res.data.user,
      })
    );

    navigate("/home");
  };

  return (
    <>
      <Navbar />

      <div className="auth-page-wrapper">
        <form className="auth-card" onSubmit={handleSubmit}>
          <h1 className="auth-title">Admin Register</h1>
          <p className="auth-subtitle">Create a new admin account</p>

          <input name="name" placeholder="Name" required />
          <input name="email" type="email" placeholder="Email" required />
          <input name="password" type="password" placeholder="Password" required />
          <input name="department" placeholder="Department" required />

          <button className="auth-submit auth-primary">Register</button>

          <p className="auth-alt-action">
            <Link to="/admin/login">Admin Login</Link>
          </p>
        </form>
      </div>
    </>
  );
};

export default AdminRegister;
