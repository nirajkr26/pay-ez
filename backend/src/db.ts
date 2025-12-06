import mongoose, { Document } from "mongoose";

export interface userType  {
    firstName: string;
    lastName?: string;
    email: string;
    password: string
}

const userSchema = new mongoose.Schema<userType>({
    firstName: { type: String, required: true },
    lastName: { type: String },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true }
})

export const User = mongoose.model<userType>("User", userSchema);

