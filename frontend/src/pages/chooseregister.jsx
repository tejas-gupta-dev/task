import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from "../components/navbar";

const Chooseregister = () => {
  return (
    <>
    <Navbar />
    <main className="auth-page-wrapper">
      <section
        className="auth-card"
        role="region"
        aria-labelledby="choose-register-title"
      >
        <header>
          <h1 id="choose-register-title" className="auth-title">
            Register
          </h1>
          <p className="auth-subtitle">
            Pick how you want to join the platform.
          </p>
        </header>

        <div className="auth-action-group">
          <Link to="/user/register" className="auth-submit auth-primary">
            Register as normal user
          </Link>

          <Link to="/admin/register" className="auth-submit auth-secondary">
            Register as admin
          </Link>
        </div>

        <p className="auth-alt-action">
          Already have an account? <Link to="/user/login">Sign in</Link>
        </p>
      </section>
    </main>
    </>
  );
};

export default Chooseregister;
