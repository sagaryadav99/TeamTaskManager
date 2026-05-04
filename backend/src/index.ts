import dotenv from "dotenv";
dotenv.config();
import express from "express";
import { dbconnect } from "./db";
import { authrouter } from "./authrouter";
import { dashboardrouter } from "./dashboardrouter";
import { projectrouter } from "./projectrouter";
const app = express();
app.use(express.json());
app.use("/api/user", authrouter);
app.use("/api/dashboard", dashboardrouter);
app.use("/api/project", projectrouter);
async function startserver() {
  try {
    await dbconnect();
    app.listen(3000, () => {
      console.log("listening on port 3000");
    });
  } catch (e) {
    console.log(e);
    console.log("failed to start the server");
  }
}
startserver();
