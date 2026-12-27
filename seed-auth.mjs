import "dotenv/config";
import { MongoClient } from "mongodb";

const BASE_URL = "http://localhost:3000";
const DEMO_USERS = [
  {
    name: "Tariqul Islam (Admin)",
    email: "admin@vendora.bd",
    password: "Password123!",
    roles: ["admin", "customer"],
    vendorId: "",
  },
  {
    name: "Rafiqul Hasan (Dhaka Tech Hub)",
    email: "vendor@vendora.bd",
    password: "Password123!",
    roles: ["vendor", "customer"],
    vendorId: "v-1",
  },
  {
    name: "Sadia Afrin",
    email: "customer@vendora.bd",
    password: "Password123!",
    roles: ["customer"],
    vendorId: "",
  },
];

async function seedDemoAuthUsers() {
  if (!process.env.MONGODB_URI) {
    console.error("Missing MONGODB_URI in vendora/.env.local");
    process.exit(1);
  }

  const client = new MongoClient(process.env.MONGODB_URI);
  await client.connect();
  const db = client.db("vendora");

  for (const u of DEMO_USERS) {
    const res = await fetch(`${BASE_URL}/api/auth/sign-up/email`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Origin: BASE_URL,
      },
      body: JSON.stringify({
        name: u.name,
        email: u.email,
        password: u.password,
      }),
    });

    const body = await res.json().catch(() => ({}));
    if (
      !res.ok &&
      !String(body?.message || "")
        .toLowerCase()
        .includes("exist")
    ) {
      console.error(`Sign-up failed for ${u.email}:`, body);
      continue;
    }

    const updated = await db.collection("user").findOneAndUpdate(
      { email: u.email },
      {
        $set: {
          roles: u.roles,
          status: "active",
          vendorId: u.vendorId,
          emailVerified: true,
        },
      },
      { returnDocument: "after" },
    );

    if (u.vendorId && updated?._id) {
      await db
        .collection("vendors")
        .updateOne(
          { id: u.vendorId },
          { $set: { ownerUserId: String(updated._id) } },
        );
    }

    console.log(`Ready: ${u.email} -> roles: [${u.roles.join(", ")}]`);
  }

  await client.close();
}

seedDemoAuthUsers();
