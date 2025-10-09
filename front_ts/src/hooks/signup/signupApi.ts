import api from "../../api/axios";
import type { user } from "../../utils/types";

const signApi = async (userData: user) => {
  const res = await api.post("/signup", userData);
  localStorage.setItem("token", res?.data?.token);
  return res;
};

export default signApi;
