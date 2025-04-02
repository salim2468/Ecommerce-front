import { Navigate, Outlet } from "react-router";
import { useAppSelector } from "../../hooks/redux";

const AuthRoute = () => {
  const user = useAppSelector((state) => state.user);

  return user ? <Navigate to="/" replace /> : <Outlet />;
};

export default AuthRoute;
