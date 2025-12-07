import mongoose, { Document } from "mongoose";

export interface userType {
    firstName: string;
    lastName?: string;
    email: string;
    password: string
}

export interface accountType extends Document {
    userId: mongoose.Types.ObjectId;
    balance: number
}

const userSchema = new mongoose.Schema<userType>({
    firstName: { type: String, required: true },
    lastName: { type: String },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true }
})

export const User = mongoose.model<userType>("User", userSchema);


const accountSchema = new mongoose.Schema<accountType>({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
        unique: true
    },
    balance: { required: true, type: Number, default: 0 }
})

export const Account = mongoose.model<accountType>("Account", accountSchema)
