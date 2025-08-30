import { NextResponse } from "next/server";
import { query } from "@/lib/db";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const SECRET_KEY = process.env.JWT_SECRET;

export async function POST(request) {
  try {
    const { username, password } = await request.json();

  const users = await query("SELECT * FROM users WHERE username = ?", [username]);

    if (users.length === 0)
      return NextResponse.json({ error: "ไม่พบผู้ใช้" }, { status: 404 });

    const user = users[0];
    const isValid = await bcrypt.compare(password, user.password);

    if (!isValid)
      return NextResponse.json(
        { error: "รหัสผ่านไม่ถูกต้อง" },
        { status: 401 }
      );

    // เช็ค admin
    const isAdmin = user.username === "adminscrap" && user.department === "AC";

    const token = jwt.sign(
      {
        userId: user.id,
        username: user.username,
        department: user.department,
        isAdmin,
      },
      SECRET_KEY,
      { expiresIn: "1d" }
    );

    return NextResponse.json({
      token,
      user: {
        id: user.id,
        username: user.username,
        department: user.department,
        isAdmin, // ใช้ตัวแปร isAdmin จริง ๆ
      },
    });
  } catch (error) {
    console.error("Login error:", error);
    return NextResponse.json({ error: "เกิดข้อผิดพลาด" }, { status: 500 });
  }
}
