import Router from "express";
import bcrypt from "bcrypt";
import { Request, Response } from "express";
import { User } from "./models/users";
import jwt from "jsonwebtoken";
export const authrouter = Router();
authrouter.post("/signup", async function (req: Request, res: Response) {
  const { username, password } = req.body;
  const finduser = await User.find({ username });
  if (finduser.length > 0) {
    res.status(409).json({ message: "user already present" });
    return;
  }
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
    res.status(404).json({ message: "user not found" });
    return;
  }
  const comparison = await bcrypt.compare(password, user.password);
  if (!comparison) {
    res.status(401).json({ message: "wrong password entered" });
    return;
  }
  let token = jwt.sign({ id: user._id }, process.env.JWT_SECRET as string);
  res.status(200).json({ token: token });
});
