import mongoose from "mongoose";

const db = () => {
  try {
    const res = mongoose
      .connect("mongodb://localhost:27017/task_BRS")
      .then(() => {
        console.log("database connected successfully!!");
      });
  } catch (error) {
    console.log("error in db connection", error);
  }
};

export default db;
