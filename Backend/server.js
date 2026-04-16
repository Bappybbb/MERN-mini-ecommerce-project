import express from "express";
import dotenv from "dotenv";
import connectDB from "./database/db.js";
import userRoute from "./routes/userroutes.js";
import cors from 'cors'



dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json());
app.use(cors({
  origin: "http://localhost:5173",
  credentials: true
}));


app.use("/api/v1/user", userRoute);

app.listen(PORT, () => {
    connectDB();
    console.log(`server is running on port ${PORT}`);
});