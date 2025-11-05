import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchCart,
  removeFromCart,
  updateCart,
} from "../redux/slices/cartSlice";
import { Box, Button, Container, Grid, Skeleton, Stack } from "@mui/material";

const CartPage = () => {
  const dispatch = useDispatch();
  const { cart, loading, error } = useSelector((state) => state.cart);

  useEffect(() => {
    dispatch(fetchCart());
  }, [dispatch]);
  console.log(cart);
  const total =
    cart?.items?.reduce(
      (acc, item) => acc + item.product.price * item.quantity,
      0
    ) || 0;

  if (loading == true || !cart) {
    <Skeleton animation="wave" variant="rounded" height={300} width={400} />;
  }
  return (
    <Container maxWidth="lg">
      <h2>Shopping Cart</h2>
      {cart?.length === 0 ? (
        <p>Your cart is empty</p>
      ) : (
        <Grid container spacing={1} bgcolor={"#ffb276ff"}>
          <Grid size={8} border={1}>
            {cart?.items?.map((item) => (
              <Stack
                key={item._id}
                spacing={2}
                direction={"row"}
                justifyContent={"space-between"}
              >
                <Box>
                  <h3>{item.product.name}</h3>
                  <p>
                    ₹{item.product.price} x {item.quantity}
                  </p>
                </Box>
                <Box alignContent={"center"}>
                  <button
                    onClick={() => {
                      dispatch(
                        updateCart({
                          productId: item.product._id,
                          quantity: item.quantity + 1,
                        })
                      );
                      dispatch(fetchCart());
                    }}
                  >
                    +
                  </button>
                  {item.quantity}
                  <button
                    onClick={() => {
                      dispatch(
                        updateCart({
                          productId: item.product._id,
                          quantity: item.quantity - 1,
                        })
                      );
                      dispatch(fetchCart());
                    }}
                  >
                    -
                  </button>
                  <button
                    onClick={() => dispatch(removeFromCart(item.product._id))}
                    className="btn btn-outline-danger btn-sm"
                  >
                    Remove
                  </button>
                </Box>
              </Stack>
            ))}
          </Grid>
          <Grid size={{ xs: 6, md: 4 }} border={1} sx={{ p: "20px" }}>
            <h4>Total: ₹{total}</h4>
            <Button variant="contained" color="success">
              Proceed to Checkout
            </Button>
          </Grid>
        </Grid>
      )}
    </Container>
  );
};

export default CartPage;
