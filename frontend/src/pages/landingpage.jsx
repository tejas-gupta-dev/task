import { useNavigate } from "react-router-dom";
import "../App.css";

const Landing = () => {
  const navigate = useNavigate();

  return (
    <div className="landing-container">
      
      <video
        className="landing-video"
        autoPlay
        loop
        muted
        playsInline
      >
        <source src="/src/assets/landing-bg.mp4" type="video/mp4" />
      </video>

      <div className="landing-overlay"></div>

      
      <div className="landing-content">
        <h1>Employee Leave Management</h1>
        <p>
          Smart, fast & transparent leave handling for employees and admins
        </p>

        <button onClick={() => navigate("/home")}>
          Get Started
        </button>
      </div>
    </div>
  );
};

export default Landing;
