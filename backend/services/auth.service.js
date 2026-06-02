import bcrypt from "bcrypt";
import User from "../models/user.model.js";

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