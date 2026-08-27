// import React, { useState } from "react";
// import { useDispatch } from "react-redux";
// import { useNavigate } from "react-router-dom";
// import { loginUser } from "../redux/authSlice";

// function Login() {
//   const dispatch = useDispatch();
//   const navigate = useNavigate();

//   const [username, setUsername] = useState("");
//   const [password, setPassword] = useState("");
//   const [error, setError] = useState("");

//   const handleSubmit = async (event) => {
//     event.preventDefault();

//     setError("");

//     try {
//       const result = await dispatch(
//         loginUser({
//           username,
//           password,
//         })
//       );

//       if (result.meta && result.meta.requestStatus === "fulfilled") {
//         navigate("/dashboard");
//       } else {
//         setError("Login failed");
//       }
//     } catch (err) {
//       setError("Login failed");
//     }
//   };

//   return (
//     <div className="login-container">
//       <h1>MindMesh Login</h1>

//       <form onSubmit={handleSubmit}>
//         <input
//           type="text"
//           placeholder="MindMesh Username"
//           value={username}
//           onChange={(e) => setUsername(e.target.value)}
//           required
//         />

//         <input
//           type="password"
//           placeholder="Enter Password"
//           value={password}
//           onChange={(e) => setPassword(e.target.value)}
//           required
//         />

//         {error && (
//           <div className="error-message">
//             {error}
//           </div>
//         )}

//         <button type="submit">
//           Login
//         </button>
//       </form>
//     </div>
//   );
// }

// export default Login;