import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    name: { 
        type: String,
        required: [true, "Product name is required"],
        trim: true,
        minlength: 2 },

    price: { 
        type: Number,
        required: [true, "Price is required"], 
        min: [0, "Price must be >= 0"] },

    categoryId: { 
        type: mongoose.Schema.Types.ObjectId,
        ref: "Category", 
        required: [true, "categoryId is required"] },
  },
  { timestamps: true }
);

export default mongoose.model("Product", productSchema);