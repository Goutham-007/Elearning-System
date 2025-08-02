import React from "react";
import { AppBar, Toolbar, Typography, Button, Box } from "@mui/material";
import { useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  const handleLogout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <AppBar position="static" color="default" sx={{ backgroundColor: "#1e1e1e" }}>
      <Toolbar>
        <Typography variant="h6" sx={{ flexGrow: 1, color: "#ffffff" }}>
          E-Learning Platform
        </Typography>
        <Box>
          <Button color="inherit" onClick={() => navigate("/")}>
            Home
          </Button>

          {!token ? (
            <>
              <Button color="inherit" onClick={() => navigate("/login")}>
                Login
              </Button>
              <Button color="inherit" onClick={() => navigate("/register")}>
                Register
              </Button>
            </>
          ) : (
            <>
              {role === "ADMIN" && (
                <Button color="inherit" onClick={() => navigate("/admin")}>
                  Admin Dashboard
                </Button>
              )}
              {role === "STUDENT" && (
                <Button color="inherit" onClick={() => navigate("/student")}>
                  Student Dashboard
                </Button>
              )}
              <Button color="inherit" onClick={handleLogout}>
                Logout
              </Button>
            </>
          )}
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;
