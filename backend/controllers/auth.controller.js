import { signupSchema, loginSchema } from "../validator/auth.validator.js"

import {registerUser, loginUser}from "../services/auth.service.js";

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

export const login = async (req,res,next) => {
  try {
    const { email, password } = loginSchema.parse(req.body);

    const {user,accessToken,refreshToken} = await loginUser(email,password);

    res.status(200).json({
      success: true,
      message: "Login successful",

      data: {
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
        },

        accessToken,
        refreshToken,
      },
    });
  } catch (error) {
    next(error);
  }
};