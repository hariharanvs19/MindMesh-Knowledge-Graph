import React from "react";

const Account = () => {
  const username = localStorage.getItem("username");

  return (
    <div className="account-page">
      <h1>Welcome to MindMesh</h1>

      <p>
        You are successfully logged in.
      </p>

      {username && (
        <h2>Welcome, {username}!</h2>
      )}

      <p>
        Your knowledge workspace is ready.
      </p>
    </div>
  );
};

export default Account;