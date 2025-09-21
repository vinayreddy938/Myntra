import { Navigate, Outlet } from "react-router-dom";

const ProtectedRoute = () => {
  const access_token = localStorage.getItem("access_token"); // corrected

  if (access_token) {
    return <Outlet />;
  }

  return <Navigate to="/" />;
};

export default ProtectedRoute;
