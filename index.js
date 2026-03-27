// import dns from "node:dns/promises";
// dns.setServers(["1.1.1.1"]);
import express from "express";
import dotenv from "dotenv";
import connectDb from "./utils/connectDB.js";
import authRouter from "./routes/auth.routes.js";
import userRouter from "./routes/user.routes.js";
import notesRouter from "./routes/generate.routes.js";
import pdfRouter from "./routes/pdfDownload.routes.js";
import cookieParser from "cookie-parser";
import cors from "cors";
dotenv.config();

const PORT = process.env.PORT || 8080;
const app = express();

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
  }),
);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

app.get("/", (req, res) => {
  res.json({ message: "Exam Notes AI is Up and Running 🚀" });
});

app.use("/api/auth", authRouter);
app.use("/api/user", userRouter);
app.use("/api/notes", notesRouter);
app.use("/api/pdf", pdfRouter);
app.listen(PORT, () => {
  console.log("server is running on port 🚀", PORT);
  connectDb();
});


