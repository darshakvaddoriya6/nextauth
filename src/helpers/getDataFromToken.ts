import { NextRequest } from "next/server";
import jwt from "jsonwebtoken";

export const getDataFromToken = (request: NextRequest) => {
    try {
        const token = request.cookies.get("token")?.value || '';

        if (!token) {
            throw new Error("No authentication token provided");
        }

        const decodedToken: any = jwt.verify(token, process.env.NEXT_PUBLIC_JWT_SECRET!);
        return decodedToken.id;
    } catch (error: any) {
        if (error.name === 'JsonWebTokenError') {
            throw new Error("Invalid authentication token");
        } else if (error.name === 'TokenExpiredError') {
            throw new Error("Authentication token has expired");
        } else {
            throw new Error(error.message);
        }
    }
}