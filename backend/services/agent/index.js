import express, { Router } from "express";
import dotenv from "dotenv";
import connectDb from "./config/db.js";
dotenv.config();

const port = process.env.PORT;
const app = express();
app.use(express.json());


app.get("/", (req, res) => {
  res.json({ message: "I am Agent" });
});

app.listen(port, () => {
  console.log(`Agent started at ${port}`);
  connectDb();
});
