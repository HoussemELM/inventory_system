import { useContext, useEffect, useState } from "react";
import { FaChevronDown } from "react-icons/fa";
import "./Appbar.scss";
import { useLocation } from "react-router-dom";
import { BiLogOut } from "react-icons/bi";
import AuthContext from "../providers/AuthProvider";
import { UserModel } from "../models/UserModel";
import {jwtDecode} from "jwt-decode";
import { baseUrl } from "../utils/constants";

interface ProfileMenuProps {
  isOpen: boolean;
  toggleTheme: () => void;
  isDarkMode: boolean;
}

const ProfileMenu = ({ isOpen, toggleTheme, isDarkMode }: ProfileMenuProps) => {
  useEffect(() => {
    if (isDarkMode) {
      document.body.classList.add("dark-mode");
    } else {
      document.body.classList.remove("dark-mode");
    }
  }, [isDarkMode]);

  const { logout } = useContext(AuthContext);

  return (
    <div className={`profile-menu ${isOpen ? "" : "close"}`}>
      <div className="theme-section">
        <div className="title">Theme Mode</div>
        <div className="theme-toggle">
          <div className="toggle-button">
            <input
              type="checkbox"
              id="darkmode-toggle"
              title="Toggle Theme"
              checked={isDarkMode}
              onChange={toggleTheme}
            />
            <label htmlFor="darkmode-toggle"></label>
          </div>
        </div>
      </div>
      <button onClick={logout} className="logout">
        <span>Logout</span>
        <BiLogOut size={20} color="red" />
      </button>
    </div>
  );
};

const Appbar = () => {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [user, setUser] = useState<UserModel>({ id: 0, fullname: "", phone: "", role: "" });
  const [isLoading, setIsLoading] = useState(true); 

  const toggleTheme = () => {
    setIsDarkMode((prevMode) => {
      localStorage.setItem("isDark", `${!prevMode}`);
      return !prevMode;
    });
  };

  const data = {
    "/": "Dashboard",
    "/products": "Products",
    "/employees": "Employees",
    "/transactions": "Transactions",
  };

  const path = useLocation().pathname as "/" | "/products" | "/employees" | "/transactions";

  useEffect(() => {
    const fetchUserInfo = async () => {
      try {
        const token = localStorage.getItem("token");
        if (!token) {
          throw new Error("No token found");
        }

        const decodedToken: any = jwtDecode(token);
        const userId = decodedToken?.id;
        if (!userId) {
          throw new Error("Invalid token structure");
        }

        const response = await fetch(`${baseUrl}/user/info/${userId}`, {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        });

        if (!response.ok) {
          throw new Error(`Error fetching user data: ${response.statusText}`);
        }

        const data = await response.json();
        setUser({
          id: data.id,
          fullname: data.fullname,
          phone: data.phone,
          role: data.role,
        });
        setIsLoading(false); // Set loading state to false
      } catch (error) {
        console.error("Failed to fetch user info:", error);
        setIsLoading(false);
      }
    };

    fetchUserInfo();
  }, [isOpen]);

  return (
    <nav className="appbar">
      <div className="current-page">{data[path]}</div>
      <div className="actions-bar">
        <div onClick={() => setIsOpen((prev) => !prev)} className="profile-action">
          <div className="info">
            <div className="circle-avatar">{!isLoading ? (user.fullname ? user.fullname[0] : "") : "L"}</div>
            <span className="name">{isLoading ? "Loading..." : user.fullname}</span>
          </div>
          <FaChevronDown />
          <ProfileMenu isOpen={isOpen} toggleTheme={toggleTheme} isDarkMode={isDarkMode} />
        </div>
      </div>
    </nav>
  );
};

export default Appbar;
