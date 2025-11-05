import Card from "@mui/material/Card";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import { Link } from "react-router-dom";

const ProductCard = ({ product }) => {
  return (
    <Card sx={{ maxWidth: 345, bgcolor: "#bdd0ffff" }}>
      <CardMedia
        component="img"
        alt="add this feature first"
        height="140"
        src={product.image || "/placeholder.jpg"}
      />
      <CardContent>
        <Typography gutterBottom variant="h5" component="div">
          {product.name}
        </Typography>
        <Typography variant="body2" sx={{ color: "text.secondary" }}>
          {product.description}
        </Typography>
        <Typography variant="body2" sx={{ color: "text.secondary" }}>
          ₹{product.price}
        </Typography>
      </CardContent>
      <CardActions>
        <Link style={{ textDecoration: "none" }} to={`/product/${product._id}`}>
          View Details
        </Link>
      </CardActions>
    </Card>
  );
};

export default ProductCard;
