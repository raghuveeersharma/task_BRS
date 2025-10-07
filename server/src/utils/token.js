import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();

const genToken = (id) => {
  try {
    return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "7d" });
  } catch (error) {
    throw new Error("Error generating token: " + error.message);
  }
};

export default genToken;
