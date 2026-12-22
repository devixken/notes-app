import { readFileSync } from "node:fs";
import { z } from "zod";

/**
 * Reads a secret from the file set in `<name>_FILE`, or from `<name>` itself.
 * @param {string} name
 * @returns {string | undefined}
 */
function readSecret(name) {
  const filePath = process.env[`${name}_FILE`];
  return filePath ? readFileSync(filePath, "utf8").trim() : process.env[name];
}

const envSchema = z.object({
  PORT: z.coerce.number().int().positive().default(3000),
  MONGO_HOST: z.string().min(1),
  MONGO_DB_NAME: z.string().min(1),
  MONGO_APP_USERNAME: z.string().min(1),
  MONGO_APP_PASSWORD: z.string().min(1),
  JWT_SECRET: z.string().min(32),
});

const result = envSchema.safeParse({
  ...process.env,
  MONGO_APP_PASSWORD: readSecret("MONGO_APP_PASSWORD"),
  JWT_SECRET: readSecret("JWT_SECRET"),
});

if (!result.success) {
  for (const issue of result.error.issues) {
    console.error(`${issue.path.join(".")}: ${issue.message}`);
  }
  process.exit(1);
}

const env = result.data;
const mongoUser = encodeURIComponent(env.MONGO_APP_USERNAME);
const mongoPassword = encodeURIComponent(env.MONGO_APP_PASSWORD);

export const config = {
  port: env.PORT,
  mongoUri: `mongodb://${mongoUser}:${mongoPassword}@${env.MONGO_HOST}/${env.MONGO_DB_NAME}`,
  jwtSecret: env.JWT_SECRET,
};
