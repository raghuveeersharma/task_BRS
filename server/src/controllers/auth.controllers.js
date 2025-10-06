import User from "../models/user.model.js";
import genToken from "../utils/token.js";
export async function signup(req, res) {
  try {
    const { name, email, password, role } = req.body;
    if (!name || !email || !password || !role) {
      res.status(400).json({ message: "all fields are required!!" });
    }
    const user = await User.create({ name, email, password, role });
    const token = await genToken(user._id);
    res.status(200).json({ message: "user signup success", user, token });
  } catch (error) {
    console.log("error in signup", error);
  }
}

export async function login(req, res) {
  try {
    const { name, password } = req.body;
    if (!name || !password)
      res.status(400).json({ message: "user anme and password required" });
    const user = await User.findOne({ name });
    if (user.password != password) {
      return res.status(400).json({ message: "password is inCorrect" });
    }
    const token = await genToken(user._id);
    res.status(200).json({ message: "user Login success", token });
  } catch (error) {
    console.log("error in Login", error);
  }
}

export const protectedRout = async (req, res) => {
  try {
    res.status(200).json({ message: "congratulation" });
  } catch (error) {
    console.log("error in protected route", error);
  }
};
