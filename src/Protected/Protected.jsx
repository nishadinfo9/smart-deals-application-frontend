import React, { useContext } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { AuthContext } from "../context/AuthContenxt";

const Protected = ({ children }) => {
  const { user, loading } = useContext(AuthContext);
  const location = useLocation();

  if (loading) {
    return <p>loading...</p>;
  }

  if (user) {
    return children;
  }

  <Navigate state={location?.pathname} to="/login" replace />;
};

export default Protected;
