import express from "express"
import { signInSchema, signUpSchema } from "./validation.js"

import argon2 from "argon2"
import { User, type userType } from "./db.js"
import jwt from "jsonwebtoken"
import { ZodError } from "zod"

const userRouter = express.Router()

userRouter.post("/signup", async (req, res) => {
    try {
        const data = signUpSchema.parse(req.body)

        const exists = await User.findOne({ email: data.email })

        if (exists) return res.status(400).json({ message: "User already exists" })

        const hashedPassword = await argon2.hash(data.password)

        data.password = hashedPassword

        const user = await User.create(data as userType);
        const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET!, {
            expiresIn: "12h"
        })

        return res.json({
            message: "Signup successfull",
            token
        })

    } catch (err: any) {
        let errorMessage = err.message;
        if (err instanceof ZodError) {
            errorMessage = err.issues[0]?.message ?? "validation failed"
        }
        return res.status(400).json({ message: errorMessage })
      }
})

userRouter.post("/signin", async (req, res) => {
    try {
        const data = signInSchema.parse(req.body)

        const user = await User.findOne({ email: data.email })

        if (!user) return res.status(400).json({ message: "Invalid Credentials" })

        const isValid = await argon2.verify(user.password, data.password)

        if (!isValid) return res.status(400).json({ message: "Invalid Credentials" })

        const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET!, {
            expiresIn: '12h'
        })

        res.setHeader("Authorization", token)

        return res.json({
            message: "Sign In Successful",
            token
        })
    } catch (err: any) {
        let errorMessage = err.message;
        if (err instanceof ZodError) {
            errorMessage = err.issues[0]?.message ?? "validation failed"
        }
        return res.status(400).json({ message: errorMessage })
    }
})

userRouter.post("/update", async (req, res) => {
    try {

    } catch (err) {

    }
})

export default userRouter
