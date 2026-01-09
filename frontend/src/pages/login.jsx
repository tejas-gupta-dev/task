import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import Navbar from "../components/navbar";

const Login = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const res = await axios.post(
        'http://localhost:3000/api/user/login',
        {
          email: e.target.email.value,
          password: e.target.password.value,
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
      setError('Invalid email or password');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
    <Navbar />
    <div className="auth-page-wrapper">
      <div className="auth-card">
        <h1>User Login</h1>

        <form onSubmit={handleSubmit}>
          <input name="email" type="email" placeholder="Email" required />
          <input name="password" type="password" placeholder="Password" required />

          <button disabled={loading}>
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>

        {error && <p className="error">{error}</p>}
        <p>New user? <Link to="/user/register">Register</Link></p>
      </div>
    </div>
    </>
  );
};

export default Login;
