import { useMutation } from "@tanstack/react-query";
import signApi from "./signupApi";
import { useNavigate } from "react-router-dom";

const useSignup = () => {
  const navigate = useNavigate();
  const { mutate, isPending, error } = useMutation({
    mutationFn: signApi,
    onSuccess: () => navigate("/protector"),
  });
  return { signupMutation: mutate, isPending, error };
};

export default useSignup;
