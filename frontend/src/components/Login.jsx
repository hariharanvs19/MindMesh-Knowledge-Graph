// import React, { useState } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { loginUser } from "../redux/authSlice";

// function Login() {
//   const dispatch = useDispatch();

//   const { loading, error } = useSelector((state) => state.auth);

//   const [username, setUsername] = useState("");
//   const [password, setPassword] = useState("");

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     dispatch(
//       loginUser({
//         username,
//         password,
//       })
//     );
//   };

//   return (
//     <div className="auth-container">
//       <div className="auth-card">
//         <h1>MindMesh</h1>
//         <h2>Login</h2>

//         {error && (
//           <div className="error-message">
//             {error}
//           </div>
//         )}

//         <form onSubmit={handleSubmit}>
//           <div className="form-group">
//             <label>Username</label>

//             <input
//               type="text"
//               placeholder="MindMesh Username"
//               value={username}
//               onChange={(e) => setUsername(e.target.value)}
//               required
//             />
//           </div>

//           <div className="form-group">
//             <label>Password</label>

//             <input
//               type="password"
//               placeholder="Enter Password"
//               value={password}
//               onChange={(e) => setPassword(e.target.value)}
//               required
//             />
//           </div>

//           <button
//             type="submit"
//             disabled={loading}
//           >
//             {loading ? "Logging in..." : "Login"}
//           </button>
//         </form>
//       </div>
//     </div>
//   );
// }

// export default Login;