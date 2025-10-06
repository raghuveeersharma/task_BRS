import jwt from "jsonwebtoken";

const genToken = async (id) => {
  try {
    const token = jwt.sign({ id }, "kuchbhiho", { expiresIn: "7d" });
    return token;
  } catch (error) {
    console.log("error in token generation", error);
  }
};
export default genToken;

export const verifyToken = async (token) => {
  try {
    return await jwt.verify(token, "kuchbhiho");
  } catch (error) {
    console.log("error in jwt verify", error);
  }
};
