import {
  createContext,
  useState,
  useEffect
} from "react";

export const AuthContext =
  createContext();

export const AuthProvider = ({
  children
}) => {
  const [user, setUser] =
    useState(null);

  const [loading, setLoading] =
    useState(true);

  useEffect(() => {
    const token =
      localStorage.getItem(
        "accessToken"
      );

    const role =
      localStorage.getItem("role");

    if (token) {
      setUser({
        token,
        role
      });
    }

    setLoading(false);
  }, []);

  const login = (
    token,
    role
  ) => {
    localStorage.setItem(
      "accessToken",
      token
    );

    localStorage.setItem(
      "role",
      role
    );

    setUser({
      token,
      role
    });
  };

  const logout = () => {
    localStorage.clear();

    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        logout,
        loading
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};