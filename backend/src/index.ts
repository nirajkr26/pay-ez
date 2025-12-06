import express from "express"
import { z } from "zod"
import mongoose from "mongoose"
import "dotenv/config"

import cors from "cors";
import router from "./route.js";


const app = express();

app.use(cors())
app.use(express.json())

app.use("/api/v1", router)

const MongoURI: any = process.env.MONGO_URI
mongoose.connect(MongoURI).then(() => {
    app.listen(3000, () => console.log("server running on port 3000"))
}).catch((err) => console.error(err.message))