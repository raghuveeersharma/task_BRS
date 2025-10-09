import { useQuery } from "@tanstack/react-query";
import api from "../api/axios";

const useAuthUser = () => {
  const token = localStorage.getItem("token");
  const authUser = useQuery({
    queryKey: ["authUser"],
    queryFn: async () => {
      try {
        console.log("token is:", token);
        const res = await api.get("/protected", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        console.log(res.data.result);
        return res.data.result;
      } catch (error) {
        console.log("Error in getAuthUser:", error);
        return null;
      }
    },
    retry: false,
  });

  return { isLoading: authUser.isLoading, authUser: authUser ?? [] };
};

export default useAuthUser;
