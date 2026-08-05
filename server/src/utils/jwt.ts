import jwt, { SignOptions } from "jsonwebtoken";
import { env } from "../config/env";
import type { JwtPayload } from "../modules/auth/auth.types";


export const generateToken = (
  payload: JwtPayload
) => {

  const options: SignOptions = {
    expiresIn: "7d",
  };


  return jwt.sign(
    payload,
    env.JWT_SECRET,
    options
  );

};



export const verifyToken = (
  token:string
) => {

  return jwt.verify(
    token,
    env.JWT_SECRET
  );

};