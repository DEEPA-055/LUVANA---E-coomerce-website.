import React, { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext.jsx";

const Signup = () => {
  const navigate = useNavigate();
  const { signup } = useContext(AuthContext);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const onSubmit = (e) => {
    e.preventDefault();
    signup(name, email, password);
    navigate("/");
  };

  return (
    <div className="container-px mx-auto py-12">
      <div className="max-w-md mx-auto p-6 rounded-xl border bg-white">
        <h1 className="text-2xl font-bold text-center">Create account</h1>
        <form className="mt-6 space-y-4" onSubmit={onSubmit}>
          <div>
            <label className="block text-sm font-medium mb-1">Name</label>
            <input type="text" value={name} onChange={(e) => setName(e.target.value)} className="w-full rounded-lg border px-3 py-2 outline-none focus:ring-2 focus:ring-purple-600" required />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Email</label>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full rounded-lg border px-3 py-2 outline-none focus:ring-2 focus:ring-purple-600" required />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Password</label>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full rounded-lg border px-3 py-2 outline-none focus:ring-2 focus:ring-purple-600" required />
          </div>
          <button type="submit" className="w-full py-2 rounded-lg bg-purple-600 text-white hover:bg-purple-700 transition">Signup</button>
        </form>
      </div>
    </div>
  );
};

export default Signup;



