import express from "express";
import Product from "../models/productModel.js";

export const createProduct = async (req, res) => {
  const { name, description, price, category, stock } = req.body;

  const product = await Product.create({
    name,
    description,
    price,
    category,
    stock,
  });

  res.status(201).json(product);
};

export const getAllProduct = async (req, res) => {
  const products = await Product.find();
  res.status(200).json({
    success: true,
    products,
  });
};

export const getProductById = async (req, res) => {
  let { id } = req.params;
  const product = await Product.findById(id);

  if (!product) {
    res.status(404);
    throw new Error("Product not found");
  }

  res.status(200).json(product);
};
