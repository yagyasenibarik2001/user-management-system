import {
  useState
} from "react";

import {
  useNavigate,
  Link
} from "react-router-dom";

import api from "../api/axios";

const Register = () => {
  const navigate =
    useNavigate();

  const [name, setName] =
    useState("");

  const [email, setEmail] =
    useState("");

  const [password,
    setPassword] =
    useState("");

  const [message,
    setMessage] =
    useState("");

  const [error,
    setError] =
    useState("");

  const handleSubmit =
    async (e) => {
      e.preventDefault();

      try {
        const res =
          await api.post(
            "/auth/register",
            {
              name,
              email,
              password
            }
          );

        setMessage(
          res.data.message
        );

        setTimeout(() => {
          navigate(
            "/login"
          );
        }, 1000);

      } catch (err) {
        setError(
          err.response
            ?.data
            ?.message ||
            "Registration failed"
        );
      }
    };

  return (
    <div>
      <h2>
        Register
      </h2>

      {message && (
        <p>{message}</p>
      )}

      {error && (
        <p>{error}</p>
      )}

      <form
        onSubmit={
          handleSubmit
        }
      >
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) =>
            setName(
              e.target.value
            )
          }
        />

        <br />
        <br />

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
          Register
        </button>
      </form>

      <br />

      <Link
        to="/login"
      >
        Login Here
      </Link>
    </div>
  );
};

export default Register;