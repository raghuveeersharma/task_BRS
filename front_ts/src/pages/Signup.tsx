import { useState } from "react";
import ErrorComponent from "../components/ErrorComponent";
import Loading from "../components/Loading";
import type { user } from "../utils/types";
import { useNavigate } from "react-router-dom";
import usePost from "../hooks/PostHook/usePost";

const Signup = () => {
  const navigate = useNavigate();
  const [userData, setUserData] = useState<user>({
    name: "",
    email: "",
    password: "",
    role: "",
    route: "/signup",
  });

  const { postMutation, isPending, error } = usePost();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    postMutation(userData);
  };
  if (error) return <ErrorComponent />;
  if (isPending) return <Loading />;
  return (
    <div className="bg-gradient-to-bl min-h-screen from-fuchsia-200 to-fuchsia-400 p-7 flex justify-center items-center">
      <div className="bg-white border-0 p-5 max-h-96 rounded-lg space-y-3 ">
        <h1 className="text-center text-2xl">SignUp</h1>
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
            <label htmlFor="">Email</label>

            <input
              type="text"
              className="outline-none"
              value={userData.email}
              onChange={(e) =>
                setUserData({ ...userData, email: e.target.value })
              }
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
          <div className="flex flex-col">
            <label htmlFor="">ROLE</label>
            <input
              type="text"
              className="outline-none"
              value={userData.role}
              onChange={(e) =>
                setUserData({ ...userData, role: e.target.value })
              }
            />
            <hr className="bg-black h-0 w-80" />
          </div>
          <div className="mt-4 bg-fuchsia-500 h-10 w-40 hover:bg-fuchsia-600 duration-500 text-white mx-auto flex items-center justify-center rounde-lg">
            <button className="" onClick={(e) => handleSubmit(e)}>
              submit
            </button>
          </div>
          <div className="text-center">
            already signup?{" "}
            <span
              className="text-blue hover:underline cursor-pointer"
              onClick={() => navigate("/login")}
            >
              login
            </span>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Signup;
