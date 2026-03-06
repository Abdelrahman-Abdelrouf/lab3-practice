import express from "express";
import dotenv from "dotenv";

import connectDB from "./config/db.js";
import productsRoutes from "./routes/products.routes.js";
import categoriesRoutes from "./routes/categories.routes.js";
import usersRoutes from "./routes/users.routes.js";
import errorHandler from "./middlewares/errorHandler.js";

dotenv.config();

const app = express();
app.use(express.json());

const PORT = process.env.PORT || 3000;

console.log("PORT =", PORT);
console.log("MONGODB_URI =", process.env.MONGODB_URI);

await connectDB(process.env.MONGODB_URI);

app.use("/api/products", productsRoutes);
app.use("/api/categories", categoriesRoutes);
app.use("/api/users", usersRoutes);

app.use((req, res) => res.status(404).json({ error: "Not found" }));
app.use(errorHandler);

app.listen(PORT, () => console.log(`Running on http://localhost:${PORT}`));

