
import React, { useState } from "react";
import { Box, Button, TextField, Typography, Paper } from "@mui/material";
import api from "../services/api";
import { useNavigate } from "react-router-dom";
import { jwtDecode } from "jwt-decode";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const res = await api.post("/auth/login", { email, password });

      const token = res.data;
      const decoded = jwtDecode(token);
      const role = decoded.role; 
      const emailFromToken = decoded.sub;

      localStorage.setItem("token", token);
      localStorage.setItem("role", role);
      localStorage.setItem("email", emailFromToken);

      console.log("Decoded JWT Role:", role);

      if (role === "ROLE_ADMIN") navigate("/admin");
      else if (role === "ROLE_STUDENT") navigate("/student");
      else alert("Unknown role: " + role);
    } catch (err) {
      console.error("Login failed", err);
      alert("Login failed. Please check your email and password.");
    }
  };

  return (
    <Box display="flex" justifyContent="center" alignItems="center" minHeight="100vh">
      <Paper sx={{ p: 4, width: 400 }}>
        <Typography variant="h5" mb={2}>Login</Typography>
        <TextField
          label="Email"
          type="email"
          fullWidth
          margin="normal"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <TextField
          label="Password"
          type="password"
          fullWidth
          margin="normal"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <Button variant="contained" fullWidth sx={{ mt: 2 }} onClick={handleLogin}>
          Login
        </Button>
        <Button fullWidth sx={{ mt: 1 }} onClick={() => navigate("/register")}>
          New user? Register
        </Button>
      </Paper>
    </Box>
  );
}
