import React, { useState } from 'react';
import axios from 'axios';
import Navbar from "../components/navbar";

const PendingLeave = () => {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  
  const auth = JSON.parse(localStorage.getItem('auth'));
  const userId = auth?.user?._id;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setMessage('');

    const startdate = e.target.startdate.value;
    const enddate = e.target.enddate.value;
    const reason = e.target.reason.value;

    try {
      await axios.post(
        'http://localhost:3000/api/user/postleave',
        {
          userid: userId,
          startdate,
          enddate,
          reason,
        },
        { withCredentials: true }
      );

      setMessage('Leave application submitted successfully');
      e.target.reset();
    } catch (err) {
      setError('Failed to submit leave application');
    } finally {
      setLoading(false);
    }
  };

  if (!userId) {
    return <p>Please login to apply for leave.</p>;
  }

  return (
    <>
    <Navbar />
    <div className="auth-page-wrapper">
      <div className="auth-card">
        <h1>Apply for Leave</h1>

        <form onSubmit={handleSubmit}>
          <label>
            Start Date
            <input type="date" name="startdate" required />
          </label>

          <label>
            End Date
            <input type="date" name="enddate" required />
          </label>

          <label>
            Reason
            <textarea name="reason" required />
          </label>

          <button disabled={loading}>
            {loading ? 'Submitting...' : 'Apply Leave'}
          </button>
        </form>

        {message && <p style={{ color: 'green' }}>{message}</p>}
        {error && <p style={{ color: 'red' }}>{error}</p>}
      </div>
    </div>
    </>
  );
};

export default PendingLeave;
