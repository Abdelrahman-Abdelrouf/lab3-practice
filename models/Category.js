import mongoose from "mongoose";

const categorySchema = new mongoose.Schema(
  {
    name: { 
        type: String, 
        required: [true, "Category name is required"], 
        trim: true, 
        minlength: 2, 
        unique: true },
  },
  { timestamps: true }
);

export default mongoose.model("Category", categorySchema);