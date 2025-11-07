import React from "react";
import useUserStore from "../store/userStore";

function Dashboard() {
  const username = useUserStore((state) => state.username);

  return (
    <div className="dashboard-container">
      <h1>WELCOME, {username || "Guest"} 👋</h1>
      <p>You have successfully logged in.</p>
    </div>
  );
}

export default Dashboard;
