import { useContext } from "react";
import { AuthContext } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";
import "./Header.css";

const Header = ({ title }: { title: string }) => {
  const { logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const username = localStorage.getItem("username");

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <div className="header">
      <h2>{title}</h2>

      <div className="header-right">
        <div className="user-info">
          <img
            src="https://i.pravatar.cc/40"
            alt="profile"
            className="profile-pic"
          />
          <span className="username">{username}</span>
        </div>

        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </div>
    </div>
  );
};

export default Header;