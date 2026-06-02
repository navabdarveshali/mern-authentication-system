import bcrypt from "bcrypt";
import User from "../models/user.model.js";
import RefreshToken from "../models/refreshtoken.model.js";
import {generateAccessToken,generateRefreshToken,} from "../utils/token.utils.js";
import jwt from "jsonwebtoken";

export const registerUser = async ({
  name,
  email,
  password,
}) => {

  const existingUser = await User.findOne({
    email,
  });

  if (existingUser) {
    const error = new Error( "User already exists");

    error.statusCode = 409;

    throw error;
  }

  const hashedPassword =
    await bcrypt.hash(password, 10);

  const user = await User.create({
    name,
    email,
    password: hashedPassword,
  });

  return user;
};

export const loginUser = async (email,password) => {
  const user = await User.findOne({email});

  if (!user) {
    const error = new Error("Invalid credentials");

    error.statusCode = 401;

    throw error;
  }

  const isMatch = await bcrypt.compare(password,user.password);

  if (!isMatch) {
    const error = new Error("Invalid credentials");

    error.statusCode = 401;

    throw error;
  }

  const accessToken = generateAccessToken(user._id);

  const refreshToken = generateRefreshToken(user._id);

  await RefreshToken.create({
    userId: user._id,
    token: refreshToken,
  });

  return {
    user,
    accessToken,
    refreshToken,
  };
};

export const refreshAccessToken = async (refreshToken) => {

  if (!refreshToken) {
    const error = new Error(
      "Refresh token required"
    );

    error.statusCode = 401;

    throw error;
  }

  const storedToken = await RefreshToken.findOne({
      token: refreshToken,
    });

  if (!storedToken) {
    const error = new Error(
      "Invalid refresh token"
    );

    error.statusCode = 401;

    throw error;
  }

  const decoded = jwt.verify(
    refreshToken,
    process.env.REFRESH_SECRET
  );

  const accessToken =
    generateAccessToken(
      decoded.userId
    );

  return accessToken;
};

export const logoutUser = async (refreshToken) => {

  await RefreshToken.deleteOne({
    token: refreshToken,
  });

};