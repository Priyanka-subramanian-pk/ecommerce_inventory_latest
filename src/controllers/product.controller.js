const Product = require("../models/Product");

exports.createProduct = async (req, res) => {
  const product = await Product.create(req.body);
  res.json(product);
};

exports.searchProducts = async (req, res) => {

  const { minPrice, maxPrice, category } = req.query;

  const match = {};
  if (category) match.category = category;

  const products = await Product.aggregate([
    { $match: match },
    { $unwind: "$variants" },
    {
      $match: {
        "variants.price": {
          $gte: Number(minPrice || 0),
          $lte: Number(maxPrice || 100000)
        }
      }
    }
  ]);

  res.json(products);
};