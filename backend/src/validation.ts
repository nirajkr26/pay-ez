import {  z } from "zod"

export const strongPassword = z.string().trim().min(8, "Password must be at least 8 characters").regex(/[A-Z]/, "Password must contain at least one uppercase letter").regex(/[a-z]/, "Password must contain at least one lowercase letter").regex(/[0-9]/, "Password must contain at least one digit").regex(/[^A-Za-z0-9]/, "Password must contain at least one special character").regex(/^\S*$/, "Password cannot contain spaces")

export const signUpSchema = z.object({
    firstName: z.string().trim().min(2, "First Name must be at least 2 chararcters"),
    lastName: z.string().trim().optional(),
    email: z.email("Invalid email format"),
    password: strongPassword
})

export const signInSchema = z.object({
    email:z.email("Invalid email format"),
    password: strongPassword
})

export const updateSchema = z. object({
    firstName: z.string().trim().optional(),
    lastName: z.string().trim().optional(),
    email: z.email("Invalid email format").optional(),
    password: strongPassword.optional()
})