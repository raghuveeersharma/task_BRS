import api from "../../api/axios";
import type { user } from "../../utils/types";

export const postApi = async (userData: user) => {
  const res = await api.post(`${userData.route}`, userData);
  localStorage.setItem("token", res?.data?.token);
  console.log(res);
  return res;
};
