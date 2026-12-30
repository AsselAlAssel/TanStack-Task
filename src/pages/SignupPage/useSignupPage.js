import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useMutation } from "@tanstack/react-query";
import { useDispatch } from "react-redux";
import { api } from "../../api/client";
import { login } from "../../store";

// Practice signup: saves the user in db.json through json-server.
// Never store plain passwords in a real app.
export function useSignupPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const signupMutation = useMutation({
    mutationFn: async () => {
      const cleanEmail = email.trim().toLowerCase();
      const existing = await api.get("/users", { params: { email: cleanEmail } });
      if (existing.data.length > 0) throw new Error("This email is already registered.");

      const res = await api.post("/users", {
        name: name.trim(),
        email: cleanEmail,
        password,
        role: "user",
      });
      const { password: _password, ...safeUser } = res.data; // never keep the password
      return safeUser;
    },
    onSuccess: (user) => {
      dispatch(login(user)); // sign in right after signing up
      navigate("/", { replace: true });
    },
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    signupMutation.mutate();
  };

  return {
    name,
    setName,
    email,
    setEmail,
    password,
    setPassword,
    handleSubmit,
    isLoading: signupMutation.isPending,
    errorMessage: signupMutation.error?.message,
  };
}
