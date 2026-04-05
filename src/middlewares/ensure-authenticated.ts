import { Request, Response, NextFunction } from "express";
import { verify } from "jsonwebtoken";
import { AppError } from "@/utils/AppError";
import { authConfig } from "@/configs/auth";

interface TokenPayload {
    role: string;
    sub: string
}

function ensureAuthenticated(request: Request, response: Response, next: NextFunction){
    try {
        const authHeader = request.headers.authorization

        if (!authHeader) {
            throw new AppError("JWT token not found", 401) 
        }

        // O "detalhe": garantimos que pegamos o token após o espaço
        const parts = authHeader.split(" ")

        if (parts.length !== 2) {
             throw new AppError("Invalid JWT token", 401)
        }

        const [, token] = parts
        
        const { role, sub: user_id } = verify(token, authConfig.jwt.secret) as TokenPayload

        request.user = {
            id: user_id,
            role
        }

        return next()
    } catch (error) {
        // Se cair aqui, a requisição para e o Insomnia mostra 401
        throw new AppError("Invalid JWT token", 401)
    }
}

export { ensureAuthenticated }