import { Outlet, useNavigate } from "react-router";
import useAuthUser from "../hooks/jwtAuthHook/useJwtAuth";

const ProtectorComponent = () => {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  if (!token) navigate("/login");
  const { isLoading, authUser } = useAuthUser();
  console.log("protector", authUser.data);
  if (isLoading) return <h1>Loading...</h1>;
  return <Outlet context={{ users: authUser.data?.result }} />;
};

export default ProtectorComponent;
