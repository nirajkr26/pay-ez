import type { NextFunction, Request, Response } from "express"
import jwt from "jsonwebtoken"


declare global {
    namespace Express {
        interface Request {
            userId?: string
        }
    }
}

export const userMiddleware = (req: Request, res: Response, next: NextFunction) => {

    const header = req.headers["authorization"]

    if (!header) {
        return res.status(401).json({ message: "Authorization header is missing" })
    }

    try {
        const decoded = jwt.verify(header, process.env.JWT_SECRET!) as { userId: string }

        if(decoded){
            req.userId  = decoded.userId
        }

        next()
    } catch (err: any) {
        return res.status(401).json({ message: err.message })
    }
}