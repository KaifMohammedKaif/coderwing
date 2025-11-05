import React from "react";
import Header from "../components/layout/Header";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts } from "../redux/slices/productSlice";
import ProductCard from "../components/products/ProductCard";
import { Box, Container, Grid, Skeleton } from "@mui/material";

const HomePage = () => {
  const dispatch = useDispatch();
  const { products, loading } = useSelector((state) => state.products);

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  return (
    <Container>
      <h2 className="mb-4">Products</h2>
      {loading ? (
        <Skeleton animation="wave" variant="rounded" height={300} width={400} />
      ) : (
        <Grid container spacing={3}>
          {products.map((product) => (
            <Box key={product._id} className="col-md-3 mb-3">
              <ProductCard product={product} />
            </Box>
          ))}
        </Grid>
      )}
    </Container>
  );
};

export default HomePage;
