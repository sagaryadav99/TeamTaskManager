import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
export async function authmiddleware(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  const token = req.headers["authorization"];
  if (!token) {
    res.status(401).json({ message: "please signin first" });
    return;
  }
  try {
    let decodedToken = jwt.verify(token, process.env.JWT_SECRET as string);
    if (typeof decodedToken === "string") {
      return;
    }
    req.userid = decodedToken.id;
    next();
  } catch (e) {
    console.log(e);
    console.log("something went wrong in verification");
    res.status(401).json({ message: "please login again" });
  }
}
