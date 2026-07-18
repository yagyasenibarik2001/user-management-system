import {
  useEffect,
  useState,
  useContext
} from "react";

import {
  useNavigate
} from "react-router-dom";

import api from "../api/axios";

import {
  AuthContext
} from "../context/AuthContext";

const Dashboard = () => {
  const navigate =
    useNavigate();

  const { logout } =
    useContext(AuthContext);

  const [profile,
    setProfile] =
    useState(null);

  const [name,
    setName] =
    useState("");

  const [email,
    setEmail] =
    useState("");

  const [currentPassword,
    setCurrentPassword] =
    useState("");

  const [newPassword,
    setNewPassword] =
    useState("");

  const [message,
    setMessage] =
    useState("");

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile =
    async () => {
      try {
        const res =
          await api.get(
            "/users/profile"
          );

        setProfile(
          res.data
        );

        setName(
          res.data.name
        );

        setEmail(
          res.data.email
        );

      } catch (err) {
        console.log(err);
      }
    };

  const updateProfile =
    async (e) => {
      e.preventDefault();

      try {
        const res =
          await api.put(
            "/users/profile",
            {
              name,
              email
            }
          );

        setMessage(
          res.data.message
        );

        loadProfile();

      } catch (err) {
        console.log(err);
      }
    };

  const changePassword =
    async (e) => {
      e.preventDefault();

      try {
        const res =
          await api.put(
            "/users/change-password",
            {
              currentPassword,
              newPassword
            }
          );

        setMessage(
          res.data.message
        );

        setCurrentPassword(
          ""
        );

        setNewPassword(
          ""
        );

      } catch (err) {
        setMessage(
          err.response
            ?.data
            ?.message
        );
      }
    };

  const handleLogout =
    async () => {
      try {

        await api.post(
          "/auth/logout",
          {
            userId:
              profile.id
          }
        );

      } catch (err) {}

      logout();

      navigate(
        "/login"
      );
    };

  if (!profile)
    return (
      <h2>
        Loading...
      </h2>
    );

  return (
    <div>

      <h1>
        Dashboard
      </h1>

      <button
        onClick={
          handleLogout
        }
      >
        Logout
      </button>

      <hr />

      <h3>
        User Profile
      </h3>

      <p>
        Name:
        {profile.name}
      </p>

      <p>
        Email:
        {profile.email}
      </p>

      <p>
        Role:
        {profile.role}
      </p>

      <hr />

      <h3>
        Update Profile
      </h3>

      <form
        onSubmit={
          updateProfile
        }
      >
        <input
          value={name}
          onChange={(e)=>
            setName(
              e.target.value
            )
          }
        />

        <br />
        <br />

        <input
          value={email}
          onChange={(e)=>
            setEmail(
              e.target.value
            )
          }
        />

        <br />
        <br />

        <button
          type="submit"
        >
          Update
        </button>
      </form>

      <hr />

      <h3>
        Change Password
      </h3>

      <form
        onSubmit={
          changePassword
        }
      >
        <input
          type="password"
          placeholder="Current Password"
          value={
            currentPassword
          }
          onChange={(e)=>
            setCurrentPassword(
              e.target.value
            )
          }
        />

        <br />
        <br />

        <input
          type="password"
          placeholder="New Password"
          value={
            newPassword
          }
          onChange={(e)=>
            setNewPassword(
              e.target.value
            )
          }
        />

        <br />
        <br />

        <button
          type="submit"
        >
          Change Password
        </button>
      </form>

      <br />

      {message && (
        <p>{message}</p>
      )}

    </div>
  );
};

export default Dashboard;