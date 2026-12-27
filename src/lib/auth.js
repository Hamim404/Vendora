import { betterAuth } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI;
if (!uri) {
  throw new Error("Missing MONGODB_URI in vendora/.env.local");
}

const globalForMongo = globalThis;
const client = globalForMongo._vendoraAuthClient || new MongoClient(uri);
if (process.env.NODE_ENV !== "production") {
  globalForMongo._vendoraAuthClient = client;
}

const db = client.db("vendora");

export const auth = betterAuth({
  database: mongodbAdapter(db),
  emailAndPassword: {
    enabled: true,
    autoSignIn: true,
  },
  user: {
    additionalFields: {
      roles: {
        type: "string[]",
        defaultValue: ["customer"],
        input: false,
      },
      status: {
        type: "string",
        defaultValue: "active",
        input: false,
      },
      vendorId: {
        type: "string",
        required: false,
        defaultValue: "",
        input: false,
      },
    },
  },
});
