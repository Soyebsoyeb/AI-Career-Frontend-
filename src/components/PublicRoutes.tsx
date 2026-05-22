import { Navigate, Outlet } from "react-router-dom";
import { useAppData } from "../context/Appcontext";

const PublicRoutes = () => {
  const { isAuth, loading } = useAppData();
  if (loading) return null;

  return isAuth ? <Navigate to={"/"} replace /> : <Outlet />;
};

export default PublicRoutes;