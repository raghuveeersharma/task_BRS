import { useMutation } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { postApi } from "./postApi";

const usePost = () => {
  const navigate = useNavigate();
  const { mutate, isPending, error } = useMutation({
    mutationFn: postApi,
    onSuccess: () => navigate("/protector"),
  });
  return { postMutation: mutate, isPending, error };
};

export default usePost;
