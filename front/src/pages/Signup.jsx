import { useState } from "react";

const Signup = () => {
  const [userData, setUserData] = useState({
    name: "",
    email: "",
    password: "",
    role: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("http://localhost:5000/api/auth/signup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(userData),
      });
      const result = await res.json();
      console.log("res is", result);
    } catch (error) {
      console.log("error in handleSubmit", error);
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
          <button
            className="mt-4 bg-fuchsia-500 h-10 w-20 text-white rounde-lg"
            onClick={(e) => handleSubmit(e)}
          >
            submit
          </button>
        </form>
      </div>
    </div>
  );
};

export default Signup;
