import { useState, useContext } from "react";
import { useNavigate, Link } from "react-router-dom";

import api from "../api/axios";
import { AuthContext } from "../context/AuthContext";

const Login = () => {
  const navigate = useNavigate();

  const { login } =
    useContext(AuthContext);

  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  const [error, setError] =
    useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res =
        await api.post(
          "/auth/login",
          {
            email,
            password
          }
        );

      login(
        res.data.accessToken,
        res.data.role
      );

      localStorage.setItem(
        "refreshToken",
        res.data.refreshToken
      );

      if (
        res.data.role === "admin"
      ) {
        navigate("/admin");
      } else {
        navigate("/dashboard");
      }
    } catch (err) {
      setError(
        err.response?.data
          ?.message ||
          "Login failed"
      );
    }
  };

  return (
    <div>
      <h2>Login</h2>

      {error && (
        <p>{error}</p>
      )}

      <form
        onSubmit={
          handleSubmit
        }
      >
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) =>
            setEmail(
              e.target.value
            )
          }
        />

        <br />
        <br />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) =>
            setPassword(
              e.target.value
            )
          }
        />

        <br />
        <br />

        <button
          type="submit"
        >
          Login
        </button>
      </form>

      <br />

      <Link
        to="/register"
      >
        Register Here
      </Link>
    </div>
  );
};

export default Login;