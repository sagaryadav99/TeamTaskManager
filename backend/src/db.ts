import mongoose from "mongoose";
const dbstring = process.env.DB_STRING;
export async function dbconnect() {
  if (dbstring) {
    try {
      await mongoose.connect(dbstring);
    } catch (e) {
      console.log(e);
      throw new Error("connection to db failed");
    }
  } else {
    throw new Error("no db string provided");
  }
}
