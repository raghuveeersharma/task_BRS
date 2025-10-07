import { useEffect, useState } from "react";
import api from "../api/axios";

const useAuthHook = (token) => {
  const [isauth, setIsAuth] = useState(false);
  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState("");
  const authJwt = async () => {
    try {
      setLoading(false);
      setIsAuth(false);
      const res = await api.get("/protected", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setResponse(res.data);
      console.log(res);
      setIsAuth(true);
      setLoading(true);
    } catch (error) {
      setResponse(error);
      console.log("error in custom hook", error);
    }
  };

  useEffect(() => {
    authJwt();
  }, []);

  return [isauth, loading, response];
};

export default useAuthHook;
