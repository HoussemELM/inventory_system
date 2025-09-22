import { Link } from "react-router-dom";
import "./RegisterPage.scss";
import  { useState, ChangeEvent, FormEvent } from "react";
import AuthTextField from "../components/input/AuthTextField";
import { FaPerson, FaPhone, FaLock } from "react-icons/fa6";
import { baseUrl } from "../utils/constants";

const RegisterPage = () => {
  const [fullname, setFullname] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");

  function handleFullnameChange(event: ChangeEvent<HTMLInputElement>) {
    setFullname(event.target.value);
  }

  function handlePhoneChange(event: ChangeEvent<HTMLInputElement>) {
    setPhone(event.target.value);
  }

  function handlePasswordChange(event: ChangeEvent<HTMLInputElement>) {
    setPassword(event.target.value);
  }

  function handleConfirmPasswordChange(event: ChangeEvent<HTMLInputElement>) {
    setConfirmPassword(event.target.value);
  }

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
  
    if (!fullname || !phone || !password || !confirmPassword) {
      setError("Please fill in all fields.");
    } else if (password !== confirmPassword) {
      setError("Passwords do not match.");
    } else {
      setError("");
  
      fetch(`${baseUrl}/user/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          fullname,
          phone,
          password,
          role: "editor",
        }),
      })
        .then((res) => {
          if (res.ok) {
            alert("Registration successful");
          } else {
            res.json().then((data) => setError(data.message)); // Show error message returned by server
          }
        })
        .catch((err) => {
          setError("An error occurred while trying to register.");
          console.error("Registration error:", err);
        });
  
      console.log("Form submitted:", { fullname, phone, password });
    }
  }
  

  return (
    <div className="register">
      <div className="register__form-container">
        <header>
      <div className="logo"><img src="/logo.png" alt="" /></div>
      <h2>InventoryGenius</h2>
        </header>
        <div className="form-column">
          <h3 className="title">Register Now</h3>
          {error && <p className="error">{error}</p>}
          <form onSubmit={handleSubmit}>
            <AuthTextField
              onChange={handleFullnameChange}
              Icon={FaPerson}
              label="Enter full name"
              type="text"
            />
            <AuthTextField
              onChange={handlePhoneChange}
              Icon={FaPhone}
              label="Enter phone number"
              type="tel"
            />
            <AuthTextField
              onChange={handlePasswordChange}
              Icon={FaLock}
              label="Enter password"
              type="password"
            />
            <AuthTextField
              onChange={handleConfirmPasswordChange}
              Icon={FaLock}
              label="Confirm password"
              type="password"
            />
            <button type="submit" className="submit-btn">
              Register
            </button>
          </form>
        </div>
        <span className="auth-method">
          Already have an account? <Link to="/login" className="link">Login</Link>
        </span>
      </div>
      <div className="auth-bg">
        <img src="/auth-bg.jpg" alt="Auth Background" />
      </div>
    </div>
  );
};

export default RegisterPage;
