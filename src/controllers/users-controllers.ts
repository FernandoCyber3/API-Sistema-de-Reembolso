import { Request, Response } from 'express';
import { UserRole} from "@prisma/client"
import { prisma } from '@/database/prisma';
import { AppError } from '@/utils/AppError';
import { hash } from 'bcrypt';
import { z } from 'zod';


class UserController {
 async create(request: Request, response: Response){
   const bodySchema = z.object({
      name: z.string().trim().min(2, { message: "nome é obrigatorio"}),
      email: z.string().trim().email({ message: "E-mail inválido"})
      .toLowerCase(),
      password: z
      .string()
      .min(6, { message: " A Senha deve ter pelo menos 6 dígitos"}),
      role: z.enum([UserRole.employer, UserRole.manager])
      .default(UserRole.employer)
   })

   const { name, email, password, role} = bodySchema.parse(request.body)

   const userWithSameEmail = await prisma.user.findFirst({ where: { email }})

   if(userWithSameEmail){
      throw new AppError("E-mail já cadastrado")
   }


   const hashedPassword = await hash(password, 8)

   await prisma.user.create({
      data: {
         name,
         email,
         password: hashedPassword,
         role,
      }
   })

    response.status(201).json()
 }
}

export { UserController }