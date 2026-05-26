import argon2 from "argon2";
import { prisma } from "@/lib/prisma";
import { registerSchema } from "../schemas/register-schema";

export async function registerService(data: unknown) {
  const parsedData = registerSchema.parse(data);

  const userAlreadyExists = await prisma.user.findUnique({
    where: {
      email: parsedData.email,
    },
  });

  if (userAlreadyExists) {
    throw new Error("User already exists");
  }

  const hashedPassword = await argon2.hash(parsedData.password);

  const user = await prisma.user.create({
    data: {
      email: parsedData.email,
      hashedPassword,
    },
  });

  return user;
}
