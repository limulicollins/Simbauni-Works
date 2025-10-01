import express from "express";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

// Test route
app.get("/", (req, res) => {
  res.send("Simabauni Works API Running...");
});

app.listen(5000, () => console.log("Server running on port 5000"));

export default app;
