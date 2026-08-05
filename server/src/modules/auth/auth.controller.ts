import { Request, Response } from "express";

import {
  registerUser,
  loginUser,
} from "./auth.service";

import {
  registerSchema,
  loginSchema,
} from "./auth.validation";

import {
  successResponse,
} from "../../utils/apiResponse";



export const register = async (
  req: Request,
  res: Response
) => {

  const validatedData =
    registerSchema.parse(req.body);


  const result =
    await registerUser(validatedData);


  res.status(201).json(
    successResponse(
      "User registered successfully",
      result
    )
  );

};



export const login = async (
  req: Request,
  res: Response
) => {

  const validatedData =
    loginSchema.parse(req.body);


  const result =
    await loginUser(validatedData);


  res.status(200).json(
    successResponse(
      "Login successful",
      result
    )
  );

};