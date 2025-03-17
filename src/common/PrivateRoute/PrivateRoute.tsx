import { Navigate, Outlet } from "react-router";
import { useAppSelector } from "../../hooks/redux";

const PrivateRoute: React.FC = () => {
  const user = useAppSelector((state) => state.user);
  console.log('private');
  console.log(user);
  
  

  return user.isAuthenticated ? <Outlet /> : <Navigate to="/login" />;
};

export default PrivateRoute;
