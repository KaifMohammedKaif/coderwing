import React, { useState } from "react";
import { Box, Button, Container, TextField } from "@mui/material";
import axios from "../api/axiosConfig";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const AddProductPage = () => {
  const [formData, setFormData] = useState({});
  const navigate = useNavigate();
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevFormData) => ({
      ...prevFormData, // Spread previous state to retain other field values
      [name]: value, // Dynamically update the specific field
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = await axios.post("/products", formData);
    toast.success("Product added");
    navigate("/");
    return data;
  };

  return (
    <div>
      <Container
        maxWidth="xs"
        style={{
          backgroundColor: "#ccd3dfff",
          borderRadius: 17,
        }}
      >
        <h2 style={{ margin: "5px" }}>Add Product:</h2>
        <Box sx={{ padding: 3 }}>
          <form onSubmit={handleSubmit} className="col-md-4">
            <div className="mb-3">
              <label>Name</label>
              <br />
              <TextField
                variant="outlined"
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="form-control"
                placeholder="enter product name"
              />
            </div>
            <div className="mb-3">
              <label>Desc</label>
              <br />
              <TextField
                type="text"
                name="description"
                value={formData.description}
                onChange={handleChange}
                className="form-control"
                variant="outlined"
                placeholder="Enter desc"
              />
            </div>
            <div className="mb-3">
              <label>Category</label>
              <br />
              <TextField
                type="text"
                name="category"
                value={formData.category}
                onChange={handleChange}
                className="form-control"
                variant="outlined"
                placeholder="Enter desc"
              />
            </div>
            <div className="mb-3">
              <label>Stock</label>
              <br />
              <TextField
                type="number"
                name="stock"
                value={formData.stock}
                onChange={handleChange}
                className="form-control"
                variant="outlined"
                placeholder="Enter desc"
              />
            </div>
            <div className="mb-3">
              <label>Price</label>
              <br />
              <TextField
                type="number"
                name="price"
                value={formData.price}
                onChange={handleChange}
                className="form-control"
                variant="outlined"
                placeholder="Enter price"
              />
            </div>
            <div className="mb-3">
              <label>images</label>
              <br />
              <input
                type="file"
                name="images"
                value={formData.images}
                onChange={handleChange}
              />
            </div>
            <br />
            <Button variant="contained" color="success" type="submit">
              add product
            </Button>
          </form>
        </Box>
      </Container>
    </div>
  );
};

export default AddProductPage;
