import { useState } from "react";
import { useEffect } from "react";

const Protected = () => {
  const [isauth, setIsAuth] = useState(false);
  async function auth() {
    try {
      const token = JSON.parse(localStorage.getItem("token"));
      const res = await fetch("http://localhost:5000/api/auth/protected", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: token,
      });
    } catch (error) {
      console.log("error in protected route fetch", error);
    }
  }
  useEffect(() => {
    auth().then((res) => {
      console.log(res);
    });
  }, []);
  return (
    <div>
      {isauth ? <div>congratulation</div> : <div>this route is protected</div>}
    </div>
  );
};

export default Protected;
