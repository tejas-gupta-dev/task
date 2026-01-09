import React, { useEffect, useState } from 'react';
import axios from 'axios';
import Navbar from "../components/navbar";

const Leaves = () => {
  const [leaves, setLeaves] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchLeaves = async () => {
    const res = await axios.get(
      'http://localhost:3000/api/admin/leaves',
      { withCredentials: true }
    );
    setLeaves(res.data.leaves);
    setLoading(false);
  };

  useEffect(() => {
    fetchLeaves();
  }, []);

  const updateStatus = async (status) => {
    const auth = JSON.parse(localStorage.getItem('auth'));
    const leaveId = auth.user._id;

    await axios.put(
      `http://localhost:3000/api/admin/leaves/${leaveId}`,
      { status },
      { withCredentials: true }
    );

    setLeaves((prev) =>
      prev.map((l) =>
        l._id === leaveId ? { ...l, status } : l
      )
    );
  };

  if (loading) return <p>Loading leave requests...</p>;

  return (
    <>
    <Navbar />
    <div className="admin-leave-page">
      <h1>Leave Requests</h1>

      <table className="leave-table">
        <thead>
          <tr>
            <th>Employee</th>
            <th>Email</th>
            <th>Department</th>
            <th>From</th>
            <th>To</th>
            <th>Reason</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {leaves.map((leave) => (
            <tr key={leave._id}>
              <td>{leave.userid.name}</td>
              <td>{leave.userid.email}</td>
              <td>{leave.userid.department}</td>
              <td>{leave.startdate.slice(0, 10)}</td>
              <td>{leave.enddate.slice(0, 10)}</td>
              <td>{leave.reason}</td>
              <td>
                <span className={`status ${leave.status}`}>
                  {leave.status}
                </span>
              </td>
              <td>
                {leave.status === 'pending' && (
                  <>
                    <button
                      className="approve"
                      onClick={() =>
                        updateStatus('approved')
                      }
                    >
                      Accept
                    </button>
                    <button
                      className="reject"
                      onClick={() =>
                        updateStatus('rejected')
                      }
                    >
                      Reject
                    </button>
                  </>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
    </>
  );
};

export default Leaves;
