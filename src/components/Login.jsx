import React, { useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom"; // ✅ Import Link
import { useDispatch } from "react-redux";
import { addToCart } from "../redux/cartSlice";

const LoginPage = () => {
  const { setUser, pendingProduct, setPendingProduct } = useContext(AuthContext);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleSubmit = (e) => {
    e.preventDefault();
    setUser({ email });
    if (pendingProduct) {
      dispatch(addToCart(pendingProduct));
      setPendingProduct(null);
    }
    navigate("/");
  };

  return (
    <div className="login-body d-flex justify-content-center align-items-center vh-100">
      <div
        className="card shadow p-4 login-container"
        style={{ maxWidth: "400px", width: "100%" }}
      >
        <h2 className="text-center mb-4">Welcome Back</h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label htmlFor="email" className="form-label">Email</label>
            <input
              type="email"
              id="email"
              className="form-control"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
            />
          </div>
          <div className="mb-3">
            <label htmlFor="password" className="form-label">Password</label>
            <input
              type="password"
              id="password"
              className="form-control"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              required
            />
          </div>
          <button type="submit" className="btn btn-dark w-100">Log In</button>
        </form>

        <div className="text-center mt-3">
          <Link to="/" className="text-decoration-none fw-semibold text-black">
            ← Go to Home
          </Link>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
