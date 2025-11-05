import { useDispatch } from "react-redux";
import { logoutUser } from "../../redux/slices/userSlice";
import { Button, Grid } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { jwtDecode } from "jwt-decode";

const Header = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  return (
    <>
      <Grid container spacing={3}>
        <Button
          onClick={() => {
            navigate("/");
          }}
        >
          CoderWing-Ecom
        </Button>
        {token ? (
          <>
            <Button
              variant="contained"
              color="error"
              size="small"
              onClick={() => dispatch(logoutUser())}
            >
              Logout
            </Button>
          </>
        ) : (
          <>
            {" "}
            <Button
              variant="contained"
              color="secondary"
              size="small"
              onClick={() => {
                navigate("/login");
              }}
            >
              Login
            </Button>
            <Button
              variant="contained"
              color="success"
              size="small"
              onClick={() => {
                navigate("/register");
              }}
            >
              Register
            </Button>
          </>
        )}

        <Button
          variant="contained"
          color="primary"
          size="small"
          onClick={() => {
            navigate("/product");
          }}
        >
          add product
        </Button>
      </Grid>
    </>
  );
};

export default Header;
