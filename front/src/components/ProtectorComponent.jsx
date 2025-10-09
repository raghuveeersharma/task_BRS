import { Outlet, useNavigate } from "react-router";
// import useAuthHook from "../hooks/authHook";
import useAuthUser from "../hooks/useAuthUser";
// import { useState } from "react";

const ProtectorComponent = () => {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  if (!token) navigate("/login");
  const { isLoading, authUser } = useAuthUser();
  //   const [users, _setUsers] = useState(authUser.data);
  console.log("protector", authUser.data);
  if (isLoading) return <h1>Loading...</h1>;
  return <Outlet context={{ users: authUser.data }} />;
};

export default ProtectorComponent;
