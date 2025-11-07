import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import useUserStore from "../store/userStore";

function Login() {
  const [input, setInput] = useState("");
  const setUsername = useUserStore((state) => state.setUsername);
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    if (input.trim() !== "") {
      setUsername(input);
      navigate("/dashboard");
    } else {
      alert("Please enter a username!");
    }
  };

  return (
    <div className="login-container">
      <h2>Login Page</h2>
      <form onSubmit={handleLogin}>
        <input
          type="text"
          placeholder="Enter your username"
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button type="submit">Login</button>
      </form>
    </div>
  );
}

export default Login;
