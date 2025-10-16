import express from "express";
import dotenv from "dotenv";

// ---- Routes ----
import usersRoutes from "./routes/userRoutes.js";
import jobApplicationsRoutes from "./routes/vacancyRoutes.js";
import connectDB from "./config/db.js";

// ---- Config ----
dotenv.config();
const app = express();
const port = process.env.PORT || 4000;


// ---- Mongo DB ----
connectDB();

// ---- Middleware ----
app.use(express.json());

app.use((req, res, next) => {
  console.log(req.path, req.method);
  next();
});

// ---- Routes ----
app.use("/api/users", usersRoutes);
app.use("/api/jobApplications", jobApplicationsRoutes);

// ---- Listen ----
app.listen(port, () => {
  console.log("Listening on port", port);
});
