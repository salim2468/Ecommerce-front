import { Navigate, Outlet } from "react-router";
import { useAppSelector } from "../../hooks/redux";
import LocalStorage from "../../utils/localStorage";

const PrivateRoute: React.FC = () => {
  const user = useAppSelector((state) => state.user);

  if (user.isAuthenticated && LocalStorage.getItem("token")) {
    return <Outlet />;
  } else {
    return <Navigate to="/login" />;
  }
};

export default PrivateRoute;
