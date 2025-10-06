import jwt from "jsonwebtoken";
const verifyJwt = async (req, res, next) => {
  try {
    console.log(req.body);
    const { token } = req.body;
    if (!token) res.status(400).json({ message: "token is required" });
    const res = jwt.verify(token, "kuchbhiho");
    if (!res) res.status(400).json({ message: "Un authorized" });
    next();
  } catch (error) {
    console.log("error in auth middleware", error);
  }
};

export default verifyJwt;
