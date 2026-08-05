import { prisma } from "../../lib/prisma";
import type { RegisterDto } from "./auth.types";


export const findAdminByEmail = async (
  email:string
) => {

  return prisma.admin.findUnique({
    where:{
      email
    }
  });

};



export const createAdmin = async (
  data:RegisterDto,
  hashedPassword:string
) => {

  return prisma.admin.create({

    data:{
      name:data.name,
      email:data.email,
      password:hashedPassword
    }

  });

};