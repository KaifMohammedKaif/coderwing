import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProductDetails } from "../redux/slices/productSlice";
import { addToCart } from "../redux/slices/cartSlice";
import { useParams, useNavigate } from "react-router-dom";
import {
  Avatar,
  Box,
  Button,
  Card,
  CardHeader,
  Container,
  Grid,
  Stack,
} from "@mui/material";
import { blue } from "@mui/material/colors";
const ProductPage = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { productDetails, loading } = useSelector((state) => state.products);
  const token = localStorage.getItem("token");
  const [quantity, setQuantity] = useState(1);
  const handleAddCart = () => {
    if (!token) {
      return navigate("/login");
    }
    dispatch(addToCart({ productId: id, quantity }));
    navigate("/cart");
  };
  useEffect(() => {
    dispatch(fetchProductDetails(id));
  }, [dispatch, id]);

  if (loading || !productDetails) return <p>Loading...</p>;

  return (
    <Container maxWidth="md">
      <Grid container={"md"} spacing={1}>
        <Grid border={2} size={{ xs: 6, md: 4 }}>
          <img
            src={productDetails.image}
            alt={productDetails.name}
            className="img-fluid"
          />
        </Grid>
        <Grid border={2} size={8}>
          <h2>{productDetails.name}</h2>
          <p>{productDetails.description}</p>
          <h4>₹{productDetails.price}</h4>
          <div className="d-flex align-items-center gap-3 mb-3">
            <button className="btn btn-success" onClick={handleAddCart}>
              Add to Cart
            </button>
          </div>
        </Grid>
      </Grid>
    </Container>
  );
};

export default ProductPage;
