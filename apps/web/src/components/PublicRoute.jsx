import { Navigate, Outlet } from "react-router-dom";

export default function PublicRoute() {
  const token = localStorage.getItem("siget_token");
  return token ? <Navigate to="/dashboard" /> : <Outlet />;
}
