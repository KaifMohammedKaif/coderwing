import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { loginUser } from "../redux/slices/userSlice";
import { useNavigate, Link } from "react-router-dom";
import { Box, Button, Container, TextField } from "@mui/material";

const LoginPage = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { userInfo, loading } = useSelector((state) => state.user);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await dispatch(loginUser({ email, password }));
    if (res.meta.requestStatus === "fulfilled") navigate("/");
  };

  return (
    <>
      <Container
        maxWidth="xs"
        style={{
          backgroundColor: "#d0d5e2ff",
          borderRadius: 17,
          boxShadow: 5,
          display: "flex",
          // alignItems: "center",
          justifyContent: "center",
          flexWrap: "wrap",
        }}
      >
        <Box
          width={"300px"}
          display="flex"
          alignItems="center"
          justifyContent="center"
        >
          <h2>Login</h2>
        </Box>
        <Box sx={{ padding: 3 }}>
          <form onSubmit={handleSubmit} className="col-md-4">
            <div>
              <label>Email</label>
              <br />
              <TextField
                variant="outlined"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="form-control"
                placeholder="enter email"
              />
            </div>
            <div>
              <label>Password</label>
              <br />
              <TextField
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="form-control"
                variant="outlined"
                placeholder="Enter Password"
              />
            </div>
            <br />
            <Button
              variant="contained"
              color="primary"
              type="submit"
              disabled={loading}
            >
              {loading ? "Logging in..." : "Login"}
            </Button>
            <p>
              Don’t have an account? <Link to="/register">Register</Link>
            </p>
          </form>
        </Box>
      </Container>
    </>
  );
};

export default LoginPage;
