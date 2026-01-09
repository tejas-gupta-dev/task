import { Link, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import '../navbar.css'

const Navbar = () => {
  const navigate = useNavigate();
  const [auth, setAuth] = useState(null);

  useEffect(() => {
    const stored = localStorage.getItem('auth');
    if (stored) setAuth(JSON.parse(stored));
  }, []);

  const logout = () => {
    localStorage.removeItem('auth');
    navigate('/register');
  };

  return (
    <nav className="navbar-wrapper">
      <div className="navbar">
        <Link to="/home">Home</Link>
        {!auth && (
          <>
          <Link to="/register">Register</Link>
          {/* <Link to="/user/login">Login</Link> */}
          </>
        )}

        {auth && !auth.user.isadmin && (
          <>
          <Link to="/user/createleave">Apply Leave</Link>
          <button onClick={logout}>Logout</button>
          </>
        )}

        {auth && auth.user.isadmin && (
          <>
          <Link to="/admin/leaves">Leaves</Link>
          <button onClick={logout}>Logout</button>
          </>
        )}
      </div>
    </nav>

  );
};

export default Navbar;
