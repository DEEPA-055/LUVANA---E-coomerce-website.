import React, { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext.jsx";

const Login = () => {
  const navigate = useNavigate();
  const { login } = useContext(AuthContext);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const onSubmit = (e) => {
    e.preventDefault();
    const ok = login(email, password);
    if (ok) {
      navigate("/");
    } else {
      setError("Invalid credentials. Try again or sign up.");
    }
  };

  return (
    <div className="container-px mx-auto py-12">
      <div className="max-w-md mx-auto p-6 rounded-xl border bg-white">
        <h1 className="text-2xl font-bold text-center">Login</h1>
        <form className="mt-6 space-y-4" onSubmit={onSubmit}>
          <div>
            <label className="block text-sm font-medium mb-1">Email</label>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full rounded-lg border px-3 py-2 outline-none focus:ring-2 focus:ring-purple-600" required />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Password</label>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full rounded-lg border px-3 py-2 outline-none focus:ring-2 focus:ring-purple-600" required />
          </div>
          {error && <p className="text-sm text-red-600">{error}</p>}
          <button type="submit" className="w-full py-2 rounded-lg bg-purple-600 text-white hover:bg-purple-700 transition">Login</button>
        </form>
      </div>
    </div>
  );
};

export default Login;



