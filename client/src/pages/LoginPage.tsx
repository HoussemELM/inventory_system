import { Link } from "react-router-dom";
import "./LoginPage.scss";
import { useState, ChangeEvent, FormEvent, useContext } from "react";
import AuthTextField from "../components/input/AuthTextField";
import { FaPhone, FaLock } from "react-icons/fa6";
import AuthContext from "../providers/AuthProvider";
import CircularProgress from '@mui/material/CircularProgress';

const LoginPage = () => {
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const { login, loading } = useContext(AuthContext);

  function handlePhoneChange(event: ChangeEvent<HTMLInputElement>) {
    setPhone(event.target.value);
  }

  function handlePasswordChange(event: ChangeEvent<HTMLInputElement>) {
    setPassword(event.target.value);
  }

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    if (!phone || !password) {
      setError("Please fill in all fields.");
    } else if (!/^\+?\d{10,15}$/.test(phone)) {
      setError("Invalid phone number format.");
    } else {
      setError("");
      login(phone, password)
        .catch((err) => setError("Login failed. Please try again."+ err));
    }
  }

  return (
    <div className="login">
      {loading ? (
        <div className="center">
          <CircularProgress className="indicator" />
        </div>
      ) : (
        <div className="login__form-container">
          <header>
      <div className="logo"><img src="/logo.png" alt="" /></div>
      <h2>InventoryGenius</h2>
        </header>
          <div className="form-column">
            <h3 className="title">Login Now</h3>
            {error && <p className="error">{error}</p>}
            <form onSubmit={handleSubmit}>
              <AuthTextField
                onChange={handlePhoneChange}
                Icon={FaPhone}
                label="Enter phone number"
                type="tel"
                aria-label="Phone number"
              />
              <AuthTextField
                onChange={handlePasswordChange}
                Icon={FaLock}
                label="Enter password"
                type="password"
                aria-label="Password"
              />
              <button
                type="submit"
                className="submit-btn"
                disabled={loading}
                aria-label="Login"
              >
                {loading ? <CircularProgress size={20} /> : "Login"}
              </button>
            </form>
          </div>
          <span className="auth-method">
            Don't have an account?{" "}
            <Link to="/register" className="link">
              Register
            </Link>
          </span>
        </div>
      )}
      <div className="auth-bg">
        <img src="/auth-bg.jpg" alt="Auth Background" />
      </div>
    </div>
  );
};

export default LoginPage;
