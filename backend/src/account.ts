import express from "express"
import { authMiddleware } from "./middleware.js"
import { Account } from "./db.js"
import mongoose from "mongoose"

const accountRouter = express.Router()

accountRouter.get("/balance", authMiddleware, async (req, res) => {
    try {
        const userId = new mongoose.Types.ObjectId(req.userId)

        const account = await Account.findOne({
            userId
        })
        res.json({ balance: account?.balance })

    } catch (err: any) {
        res.status(401).json({ message: err.message })
    }
})

accountRouter.post("/transfer", authMiddleware, async (req, res) => {
    const session = await mongoose.startSession()
    try {

        const { amount, toUser } = req.body

        if (amount < 0) return res.json({ message: "Amount should be greater than 0" })


        session.startTransaction();

        const fromUserId = new mongoose.Types.ObjectId(req.userId)
        const toUserId = new mongoose.Types.ObjectId(toUser)

        const account = await Account.findOne({
            userId: fromUserId
        }).session(session)

        if (!account || account?.balance < amount) {
            await session.abortTransaction()
            return res.status(400).json({ message: "Insufficient balance" })
        }

        const toAccount = await Account.findOne({
            userId: toUserId
        }).session(session)

        if (!toAccount) {
            await session.abortTransaction()
            return res.status(400).json({ message: "Invalid account" })
        }

        await Account.updateOne({ userId: fromUserId }, { $inc: { balance: -amount } }).session(session);

        await Account.updateOne({ userId: toUserId }, { $inc: { balance: amount } }).session(session);

        await session.commitTransaction()

        res.json({
            message: "Transfer successful"
        })

    } catch (err: any) {
        res.status(401).json({ message: err.message })
    }finally{
        session.endSession()
    }
})


export default accountRouter