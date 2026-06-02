import { signupSchema } from "../validator/auth.validator.js"

import {registerUser}from "../services/auth.service.js";

export const signup = async (req,res,next) => {
  try {

    const validatedData =
      signupSchema.parse(req.body);

    const user =
      await registerUser(
        validatedData
      );

    res.status(201).json({
      success: true,
      message:
        "User registered successfully",
      data: {
        id: user._id,
        name: user.name,
        email: user.email,
      },
    });

  } catch (error) {
    
    next(error);
  }
};