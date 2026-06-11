import { z } from "zod";

export const loginSchema = z.object({
  email: z.email("Digita um e-mail válido."),
  password: z.string().min(6, "A senha tem pelo menos 6 caracteres."),
});

export const signupSchema = z.object({
  username: z
    .string()
    .min(3, "Mínimo de 3 caracteres.")
    .max(24, "Máximo de 24 caracteres.")
    .regex(
      /^[a-z0-9_-]+$/i,
      "Use apenas letras, números, hífen e underline."
    ),
  email: z.email("Digita um e-mail válido."),
  password: z.string().min(6, "Use pelo menos 6 caracteres."),
});

export type LoginInput = z.infer<typeof loginSchema>;
export type SignupInput = z.infer<typeof signupSchema>;
