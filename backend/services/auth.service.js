import bcrypt from "bcrypt";
import User from "../models/user.model.js";
import RefreshToken from "../models/refreshtoken.model.js";
import {generateAccessToken,generateRefreshToken,} from "../utils/token.utils.js";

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