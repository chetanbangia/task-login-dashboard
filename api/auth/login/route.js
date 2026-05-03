import { connectDB } from "@/lib/db";
import User from "@/models/User";
import bcrypt from "bcryptjs";

export async function POST(req) {
  await connectDB();
  const body = await req.json();

  const hashed = await bcrypt.hash(body.password, 10);

  await User.create({
    ...body,
    password: hashed
  });

  return Response.json({ msg: "User created" });
}