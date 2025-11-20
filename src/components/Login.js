import React, { useState } from "react";

const Login= () => {
  const [isLogin, setIsLogin] = useState(true);
  const [showForgot, setShowForgot] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    if (email && password) {
      alert("Login successful!");
    } else {
      alert("Please fill in all fields.");
    }
  };

  const handleForgotPassword = (e) => {
    e.preventDefault();
    if (email) {
      alert("Password reset link sent to your email.");
    } else {
      alert("Please enter your email.");
    }
  };

  const handleSignup = (e) => {
    e.preventDefault();
    if (name && email && password) {
      alert("Signup successful!");
    } else {
      alert("Please fill in all fields.");
    }
  };

  const handleToggleMode = () => {
    setIsLogin(!isLogin);
    setShowForgot(false);
    setName("");
    setEmail("");
    setPassword("");
  };

  return (
    <div style={styles.container}>
      <h2>{isLogin ? (showForgot ? "Forgot Password" : "Login") : "Sign Up"}</h2>
      <form
        onSubmit={
          isLogin
            ? showForgot
              ? handleForgotPassword
              : handleLogin
            : handleSignup
        }
        style={styles.form}
      >
        {!isLogin && (
          <input
            type="text"
            placeholder="Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            style={styles.input}
          />
        )}
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={styles.input}
        />
        {!showForgot && (
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={styles.input}
          />
        )}
        <button type="submit" style={styles.button}>
          {isLogin ? (showForgot ? "Send Reset Link" : "Login") : "Sign Up"}
        </button>

        {isLogin && (
          <div
            onClick={() => setShowForgot(!showForgot)}
            style={styles.toggleText}
          >
            {showForgot ? "Back to Login" : "Forgot Password?"}
          </div>
        )}
      </form>
      <p onClick={handleToggleMode} style={styles.switchText}>
        {isLogin
          ? "Don't have an account? Sign up"
          : "Already have an account? Login"}
      </p>
    </div>
  );
};

const styles = {
  container: {
    maxWidth: "400px",
    margin: "50px auto",
    textAlign: "center",
    fontFamily: "Segoe UI, sans-serif",
    padding: "20px",
    border: "1px solid #eee",
    borderRadius: "10px",
    boxShadow: "0 0 10px rgba(0,0,0,0.05)",
    backgroundColor: "#fff",
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "15px",
  },
  input: {
    padding: "10px",
    fontSize: "16px",
    borderRadius: "5px",
    border: "1px solid #ccc",
    outline: "none",
  },
  button: {
    backgroundColor: "#e25c47",
    color: "#fff",
    padding: "10px",
    border: "none",
    borderRadius: "5px",
    fontSize: "16px",
    cursor: "pointer",
  },
  toggleText: {
    color: "#007bff",
    cursor: "pointer",
    fontSize: "14px",
    textAlign: "right",
    marginTop: "-10px",
  },
  switchText: {
    marginTop: "20px",
    color: "blue",
    fontSize: "14px",
    cursor: "pointer",
    textDecoration: "underline",
  },
};

export default Login;
