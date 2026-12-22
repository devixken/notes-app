// Runs once, on the first start with an empty data volume
const fs = require("fs");

const appPassword = fs
  .readFileSync(process.env.MONGO_APP_PASSWORD_FILE, "utf8")
  .trim();

db = db.getSiblingDB(process.env.MONGO_DB_NAME);

db.createUser({
  user: process.env.MONGO_APP_USERNAME,
  pwd: appPassword,
  roles: [{ role: "readWrite", db: process.env.MONGO_DB_NAME }],
});
