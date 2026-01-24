import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import todoRoutes from "./routes/todoRoutes";
import userRoutes from "./routes/userRoutes";
import { errorHandler } from "./middlewares";
import cookieParser from "cookie-parser";

dotenv.config();

const app = express();

// Middleware: CORS restricted to client URL
const clientUrl = process.env.CLIENT_URL;
if (!clientUrl) {
    console.error("CLIENT_URL not defined in .env");
    process.exit(1);
}

app.use(
    cors({
        origin: clientUrl, // only allow requests from this URL
        credentials: true
    })
);
app.use(cookieParser());

app.use(express.json());

// // Routes
app.use("/api", todoRoutes);
app.use("/api", userRoutes);

app.use(errorHandler)

app.get('/', (req, res) => {
    console.log('testing');
    res.json({ "message": "haha" })
})

export default app;
