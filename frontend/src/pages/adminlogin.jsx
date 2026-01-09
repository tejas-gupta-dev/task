import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import Navbar from "../components/navbar";

const AdminLogin = () => {
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    const res = await axios.post(
      "http://localhost:3000/api/admin/login",
      {
        email: e.target.email.value,
        password: e.target.password.value,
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
          <h1 className="auth-title">Admin Login</h1>
          <p className="auth-subtitle">Sign in to your admin account</p>

          <input name="email" type="email" placeholder="Email" required />
          <input name="password" type="password" placeholder="Password" required />

          <button className="auth-submit auth-primary">Login</button>

          <p className="auth-alt-action">
            <Link to="/admin/register">Admin Register</Link>
          </p>
        </form>
      </div>
    </>
  );
};

export default AdminLogin;
