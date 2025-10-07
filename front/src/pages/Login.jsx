import { useState } from "react";
import { useNavigate } from "react-router";
import api from "../api/axios";
const Login = () => {
  const [userData, setUserData] = useState({
    name: "",
    password: "",
  });

  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      console.log("chakla");
      // const res = await fetch("http://localhost:5000/api/auth/login", {
      //   method: "POST",
      //   headers: {
      //     "Content-Type": "application/json",
      //   },
      //   body: JSON.stringify(userData),
      // });

      const res = await api.post("/login", userData);
      // const result = await res.json();
      // localStorage.setItem("token", result.token);
      // console.log("res is", result);
      localStorage.setItem("token", res?.data?.token);
      console.log(res);
      navigate("/protected");
    } catch (error) {
      console.log("error in handleLogin", error);
    }
  };
  return (
    <div className="bg-gradient-to-bl min-h-screen from-fuchsia-200 to-fuchsia-400 p-7 flex justify-center items-center">
      <div className="bg-white border-0 p-5 max-h-72 rounded-lg ">
        <form action="" className="max-h-1/2">
          <div className="flex flex-col">
            <label htmlFor="">NAME</label>
            <input
              type="text"
              value={userData.name}
              onChange={(e) =>
                setUserData({ ...userData, name: e.target.value })
              }
              className="outline-none"
            />
            <hr className="bg-black h-0 w-80" />
          </div>
          <div className="flex flex-col">
            <label htmlFor="">PASSWORD</label>
            <input
              type="password"
              className="outline-none"
              value={userData.password}
              onChange={(e) =>
                setUserData({ ...userData, password: e.target.value })
              }
            />
            <hr className="bg-black h-0 w-80" />
          </div>
          <button
            className="mt-4 bg-fuchsia-500 h-10 w-20 text-white rounde-lg"
            onClick={(e) => handleLogin(e)}
          >
            submit
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
