import mongoose from "mongoose";

export async function dbConnection() {
  try {
    await mongoose.connect(process.env.DB_URL);
    console.log("CONNECTED TO DB");
  } catch (error) {
    console.log(error.message);
    process.exit(1);
  }
}
