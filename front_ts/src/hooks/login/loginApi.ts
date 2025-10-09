import api from "../../api/axios";
import type { user } from "../../utils/types";

export const loginApi = async (LoginData: user) => {
  const res = await api.post("/login", LoginData);
  localStorage.setItem("token", res?.data?.token);
  console.log(res);
  return res;
};
