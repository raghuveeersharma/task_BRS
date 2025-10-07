import useAuthHook from "../hooks/authHook";

const Protected = () => {
  const token = localStorage.getItem("token");
  // const [isauth, setIsAuth] = useState(null);
  const [isauth, loading, response] = useAuthHook(token);
  console.log("response is:", response);
  console.log("first", loading);
  // async function auth() {
  //   try {
  //     const token = localStorage.getItem("token");

  //     // const res = await fetch("http://localhost:5000/api/auth/protected", {
  //     //   method: "POST",
  //     //   headers: {
  //     //     "Content-Type": "application/json",
  //     //     Authorization: `Bearer ${token}`,
  //     //   },
  //     // });

  //     const res = await api.get("protected", {
  //       headers: {
  //         Authorization: `Bearer ${token}`,
  //       },
  //     });

  //     // const data = await res.json();
  //     setIsAuth(res.data.message);

  //     return res.data;
  //   } catch (error) {
  //     console.error("Error in protected route fetch:", error);
  //     throw error;
  //   }
  // }

  // useEffect(() => {
  //   auth()
  //     .then((data) => {
  //       console.log("Protected data:", data);
  //     })
  //     .catch((err) => {
  //       console.error("Auth failed:", err);
  //     });
  // }, []);

  return (
    <div>
      {isauth ? (
        <div className="min-h-screen bg-gradient-to-b flex justify-center items-center from-fuchsia-200 to-fuchsia-400">
          <div className="">
            <h1 className="text-2xl font-bold">{response.message}</h1>
          </div>
        </div>
      ) : (
        <div className="min-h-screen bg-gradient-to-b flex justify-center items-center from-fuchsia-200 to-fuchsia-400">
          <div className="">
            <h1 className="text-2xl text-red-600 font-bold">
              error: {response?.response?.data?.message}
            </h1>
            <button className="bg-blue-500 text-white rounded w-16 h-8">
              Login
            </button>
            {"     "}
            <button className="bg-green-500 text-white rounded w-16 h-8">
              Signup
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Protected;
