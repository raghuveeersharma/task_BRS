import express from "express";
import db from "./config/db.js";
import userAuthRouter from "./routes/user.routes.js";
import cors from "cors";
const app = express();

app.get("/", (req, res) => {
  res.send("hello");
});
app.use(
  cors({
    origin: "*",
  })
);
app.use(express.json());

app.use("/api/auth", userAuthRouter);
app.listen(5000, () => {
  db();
  console.log(`server is listening on port ${5000}`);
});
