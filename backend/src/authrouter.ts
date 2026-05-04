import Router from "express";
import bcrypt from "bcrypt";
import { Request, Response } from "express";
import { User } from "./models/users";
import jwt from "jsonwebtoken";
export const authrouter = Router();
authrouter.post("/signup", async function (req: Request, res: Response) {
  const { username, password } = req.body;
  let hashedPassword = await bcrypt.hash(password, 10);
  const user = new User({
    username,
    password: hashedPassword,
  });
  await user.save();
  res.json({ message: "user added" });
});
authrouter.post("/signin", async function (req: Request, res: Response) {
  const { username, password } = req.body;
  const user = await User.findOne({ username: username });
  if (!user) {
    res.json({ message: "user not found" });
    return;
  }
  const comparison = await bcrypt.compare(password, user.password);
  if (!comparison) {
    res.json({ message: "wrong password entered" });
    return;
  }
  let token = jwt.sign({ id: user._id }, process.env.JWT_SECRET as string);
  res.json({ token: token });
});
