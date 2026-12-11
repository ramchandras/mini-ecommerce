
const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },

    description: {
      type: String,
      required: true
    },

    price: {
      type: Number,
      required: true,
      min: 0
    },

    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Category",
      required: true
    },

    image: {
      type: String,
      default: ""
    },

    stock: {
      type: Number,
      required: true,
      default: 0,
      min: 0
    },

    isActive: {
      type: Boolean,
      default: true
    }
  },
  { timestamps: true }
);

// Indexes for searching and filtering
productSchema.index({ name: "text", description: "text" });
productSchema.index({ category: 1 });

module.exports = mongoose.model("Product", productSchema);
