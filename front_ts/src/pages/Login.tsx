import { useState } from "react";
import { useNavigate } from "react-router";
import type { user } from "../utils/types";
import Loading from "../components/Loading";
import ErrorComponent from "../components/ErrorComponent";
import usePost from "../hooks/PostHook/usePost";

const Login = () => {
  const [userData, setUserData] = useState<user>({
    name: "",
    password: "",
    route: "/login",
  });

  const { isPending, error, postMutation } = usePost();

  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    postMutation(userData);
  };
  if (isPending) {
    return <Loading />;
  }
  if (error) return <ErrorComponent />;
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
          <div className="text-center">
            <button
              className="mt-4 bg-fuchsia-500 h-10 w-20 text-white rounde-lg"
              onClick={(e) => handleLogin(e)}
            >
              submit
            </button>
          </div>
          <div className="text-center">
            not signup?
            <span
              className="text-fuchsia-500 hover:underline cursor-pointer"
              onClick={() => navigate("/")}
            >
              signup
            </span>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;
