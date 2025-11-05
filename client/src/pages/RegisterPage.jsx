import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { registerUser } from "../redux/slices/userSlice";
import { useNavigate, Link } from "react-router-dom";
import { Box, Button, Container, TextField } from "@mui/material";

const RegisterPage = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });
  const { name, email, password } = formData;
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading } = useSelector((state) => state.user);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await dispatch(registerUser(formData));
    if (res.meta.requestStatus === "fulfilled") navigate("/");
  };

  return (
    <Container
      maxWidth="xs"
      style={{
        backgroundColor: "#cdd3dfff",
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
        <h2>Register</h2>
      </Box>
      <Box sx={{ padding: 3 }}>
        <form onSubmit={handleSubmit} className="col-md-4">
          <div className="mb-3">
            <label>Name</label>
            <br />
            <TextField
              name="name"
              value={name}
              variant="outlined"
              placeholder="Enter Name"
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
            />
          </div>
          <br />
          <div className="mb-3">
            <label>Email</label>
            <br />
            <TextField
              name="email"
              variant="outlined"
              placeholder="Enter Email"
              value={email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
            />
          </div>
          <br />
          <div className="mb-3">
            <label>Password</label>
            <br />
            <TextField
              name="password"
              type="password"
              variant="outlined"
              value={password}
              placeholder="Enter Password"
              onChange={(e) =>
                setFormData({ ...formData, password: e.target.value })
              }
            />
          </div>
          <br />
          <Button
            variant="contained"
            color="primary"
            type="submit"
            disabled={loading}
          >
            {loading ? "Registering..." : "Register"}
          </Button>
          <p className="mt-3">
            Already have an account? <Link to="/login">Login</Link>
          </p>
        </form>
      </Box>
    </Container>
  );
};

export default RegisterPage;
