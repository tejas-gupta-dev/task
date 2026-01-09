import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import Navbar from "../components/navbar";

const Register = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const res = await axios.post(
        'http://localhost:3000/api/user/register',
        {
          name: e.target.name.value,
          email: e.target.email.value,
          password: e.target.password.value,
          department: e.target.department.value,
        },
        { withCredentials: true }
      );

      localStorage.setItem(
        'auth',
        JSON.stringify({
          token: res.data.token,
          user: res.data.user,
        })
      );

      navigate('/home');
    } catch {
      setError('Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
    <Navbar />
    <div className="auth-page-wrapper">
      <div className="auth-card">
        <h1>User Register</h1>

        <form onSubmit={handleSubmit}>
          <input name="name" placeholder="Name" required />
          <input name="email" type="email" placeholder="Email" required />
          <input name="password" type="password" placeholder="Password" required />
          <input name="department" placeholder="Department" required />

          <button disabled={loading}>
            {loading ? 'Creating...' : 'Register'}
          </button>
        </form>

        {error && <p className="error">{error}</p>}
        <p>Already have an account? <Link to="/user/login">Login</Link></p>
      </div>
    </div>
    </>
  );
};

export default Register;
