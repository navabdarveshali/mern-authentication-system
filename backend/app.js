import express from 'express';
import cors from 'cors';
// import helmet from 'helmet';
import cookieParser from 'cookie-parser';
import User from "./models/user.model.js";
import errorHandler from "./middleware/errorHandler.js";
import authRoutes from "./routes/auth.routes.js";

const app = express();

app.use(express.json());
app.use(cors());
// app.use(helmet());
app.use(cookieParser());

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Authentication API Running"
  });
});

app.get("/test-user", async (req, res) => {
  const users = await User.find();

  res.json(users);
});
app.use("/api/auth",authRoutes);
app.use(errorHandler);

export default app;