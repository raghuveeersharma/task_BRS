import { useMutation } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { loginApi } from "./loginApi";

const useLogin = () => {
  const navigate = useNavigate();
  const { mutate, isPending, error } = useMutation({
    mutationFn: loginApi,
    onSuccess: () => navigate("/protector"),
  });
  return { loginMutation: mutate, isPending, error };
};

export default useLogin;
