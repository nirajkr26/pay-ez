import type { NextFunction, Request, Response } from "express"
import jwt, { type JwtPayload } from "jsonwebtoken"


declare global {
    namespace Express {
        interface Request {
            userId?: string
        }
    }
}

export const userMiddleware = (req: Request, res: Response, next: NextFunction) => {

    const header = req.headers.authorization;

    if (!header || !header.startsWith("Bearer ")) {
        return res.status(401).json({ message: "Authorization header is missing" })
    }

    const token = header.split(" ")[1]
    try {
        if (!token) return res.status(401).json({ message: "token missing" })

        const decoded = jwt.verify(token, process.env.JWT_SECRET as string) as { userId: string }

        if (decoded) {
            req.userId = decoded.userId
        }

        next()
    } catch (err: any) {
        return res.status(401).json({ message: err.message })
    }
}