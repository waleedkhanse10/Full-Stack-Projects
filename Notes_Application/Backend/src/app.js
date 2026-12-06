import express, { urlencoded } from "express";
import cookieParser from 'cookie-parser'
import cors from "cors"
import userRouter from "./routes/user.routes.js"
import notesRouter from "./routes/notes.routes.js"
import { errorHandler } from "./middlewares/error.middleware.js";

const app = express();

app.use(cors({
    origin: process.env.CORS_ORIGIN,
    credentials: true
}))

app.use(express.json({
    limit: "16kb"
}))
app.use(urlencoded({
    extended: true,
    limit: "16kb"
}))
app.use(cookieParser())

app.use('/api/v1/auth', userRouter)
app.use("/api/v1", notesRouter)

app.use(errorHandler)

export { app };