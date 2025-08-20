import express, { Request, Response, NextFunction } from "express";
import bcrypt from "bcryptjs";
import dotenv from "dotenv";
import cors from "cors";
import mongoose from "mongoose";
import session from "express-session";
import passport from "passport";
import db from "./src/config/db";

dotenv.config();
const app = express();

// Add body-parser middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Add CORS middleware
app.use(
  cors({
    origin: true, // Replace with your frontend domain, e.g., "http://localhost:3000"
    credentials: true, // Allows cookies to be sent
  })
);

app.use(
  session({
    secret: process.env.SESSION_SECRET as string,
    resave: false,
    saveUninitialized: true,
    cookie: {
      httpOnly: true,
      maxAge: 1000 * 60 * 60 * 1, // 1 day
      secure: process.env.NODE_ENV === "production", // true if HTTPS
    },
    rolling: true,
    // store: new MongoStore({
    //   mongoUrl: process.env.MONGODB_URL as string,
    //   ttl: 60 * 60 * 1, // 1 hour
    // }),
  })
)

import healthRoutes from "./src/routes/health";
import uploadRoute from './src/routes/upload';
import authRoute from './src/routes/authRoutes';

app.use("/health", healthRoutes);
app.use('/api/auth', authRoute);

// Only apply passport middleware to upload route that needs authentication
app.use('/api/upload', passport.initialize(), passport.session());
app.use('/api/upload', uploadRoute);


mongoose.Promise = global.Promise;

// //   mongodb+srv://niraveasternts:npn987654N@@cluster0.iexjg.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0

// mongoose
//   .connect(process.env.MONGODB_URL as string)
//   .then(() => {
//     console.log("connect to DB");
//   })
//   .catch((e) => {
//     console.log("not able to connect with DB");
//     console.log(e);
//   });

export default app;

