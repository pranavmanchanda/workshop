import { z } from "zod";

const envSchema = z.object({
  GITHUB_TOKEN: z.string().min(1, "GITHUB_TOKEN is required"),
  FIGMA_ACCESS_TOKEN: z.string().min(1, "FIGMA_ACCESS_TOKEN is required"),
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
});

const _env = envSchema.safeParse(process.env);

if (!_env.success) {
  console.error("Invalid environment variables:", _env.error.flatten().fieldErrors);
  throw new Error("Invalid environment variables. Check your .env.local file.");
}

export const env = _env.data;
