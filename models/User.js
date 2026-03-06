import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: [true, "User name is required"], trim: true, minlength: 2 },
    email: {
      type: String,
      required: [true, "Email is required"],
      trim: true,
      unique: true,
      lowercase: true,
      match: [/^\S+@\S+\.\S+$/, "Invalid email format"],
    },
    password: { type: String, required: [true, "Password is required"], minlength: [6, "Password min length is 6"] },
  },
  { timestamps: true }
);

export default mongoose.model("User", userSchema);