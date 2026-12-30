import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useMutation } from "@tanstack/react-query";
import { useDispatch } from "react-redux";
import { api } from "../../api/client";
import { login } from "../../store";

// Practice login: json-server has no real auth, so we look the user up by
// email and password. Never do this in a real app; the server must check it.
export function useLoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const from = useLocation().state?.from ?? "/";

  const loginMutation = useMutation({
    mutationFn: async () => {
      const res = await api.get("/users", { params: { email, password } });
      const user = res.data[0];
      if (!user) throw new Error("Wrong email or password.");
      const { password: _password, ...safeUser } = user; // never keep the password
      return safeUser;
    },
    onSuccess: (user) => {
      dispatch(login(user));
      navigate(from, { replace: true });
    },
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    loginMutation.mutate();
  };

  return {
    email,
    setEmail,
    password,
    setPassword,
    handleSubmit,
    isLoading: loginMutation.isPending,
    errorMessage: loginMutation.error?.message,
  };
}
