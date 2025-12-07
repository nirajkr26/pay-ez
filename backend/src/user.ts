import express from "express"
import { signInSchema, signUpSchema, updateSchema } from "./validation.js"
import argon2 from "argon2"
import { Account, User, type userType } from "./db.js"
import jwt from "jsonwebtoken"
import { ZodError } from "zod"
import { authMiddleware } from "./middleware.js"
import mongoose from "mongoose"

const userRouter = express.Router()

userRouter.post("/signup", async (req, res) => {
    try {
        const data = signUpSchema.parse(req.body)

        const exists = await User.findOne({ email: data.email })

        if (exists) return res.status(400).json({ message: "User already exists" })

        const hashedPassword = await argon2.hash(data.password)

        data.password = hashedPassword

        const user = await User.create(data as userType);

        const account = await Account.create({
            userId: user._id,
            balance: 1 + Math.random() * 10000
        })

        const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET!, {
            expiresIn: "12h"
        })

        res.setHeader("Authorization", "Bearer " + token)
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


        res.setHeader("Authorization", "Bearer " + token)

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

userRouter.put("/update", authMiddleware, async (req, res) => {
    try {
        const data = updateSchema.parse(req.body)

        if (data.password) {
            const hashedPassword = await argon2.hash(data.password)
            data.password = hashedPassword;
        }

        const updatedUser = await User.findByIdAndUpdate(req.userId, data, { new: true })

        if (!updatedUser) {
            return res.status(404).json({ message: "User not found" })
        }

        res.json({ message: "Updated successfully" })
    } catch (err: any) {
        let errorMessage = err.message;
        if (err instanceof ZodError) {
            errorMessage = err.issues[0]?.message ?? "validation failed"
        }
        return res.status(400).json({ message: errorMessage })
    }
})

userRouter.get("/bulk", authMiddleware, async (req, res) => {
    try {
        const filter = (req.query.filter as string)?.trim() || "";

        const currentUserId = new mongoose.Types.ObjectId(req.userId)

        const users = await User.find({
            $and: [
                { _id: { $ne: currentUserId } },
                {
                    $or: [
                        { firstName: { "$regex": filter, "$options": "i" } },
                        { lastName: { "$regex": filter, "$options": "i" } }
                    ]
                }
            ]
        }).select("_id email firstName lastName")

        res.json({
            users: users
        })
    } catch (err: any) {
        res.status(400).json({ message: err.message })
    }
})

export default userRouter

