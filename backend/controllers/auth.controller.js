import User from "../models/user.model.js";
import RefreshToken from "../models/refreshtoken.model.js"
import { signupSchema, loginSchema } from "../validator/auth.validator.js"

import {registerUser, loginUser, refreshAccessToken, logoutUser}from "../services/auth.service.js";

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


export const getProfile = async (req,res,next) => {
  try {
    const user = await User.findById(
      req.user.userId
    ).select("-password");

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    res.status(200).json({
      success: true,
      data: user,
    });
  } catch (error) {
    next(error);
  }
};

export const refreshToken = async (req,res,next) => {

  try {

    const  {refreshToken}  = req.body;

    const accessToken = await refreshAccessToken(
        refreshToken
      );

    res.status(200).json({
      success: true,
      accessToken,
    });

  } catch (error) {
    next(error);
  }

};

export const logout = async (req,res,next) => {

  try {

    const { refreshToken } = req.body;

    await logoutUser(refreshToken);

    res.status(200).json({
      success: true,
      message:
        "Logged out successfully",
    });

  } catch (error) {
    next(error);
  }

};