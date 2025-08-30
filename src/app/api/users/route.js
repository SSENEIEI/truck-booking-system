import { NextResponse } from "next/server";
import { query } from "@/lib/db";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";

const SECRET_KEY = process.env.JWT_SECRET;

// Helper: verify admin from Authorization header
async function requireAdmin(req) {
  const token = req.headers.get("authorization")?.replace("Bearer ", "");
  if (!token) throw new Error("NO_TOKEN");
  const decoded = jwt.verify(token, SECRET_KEY);
  if (!decoded.isAdmin && decoded.username !== 'adminscrap') throw new Error("NOT_ADMIN");
  return decoded;
}

// GET /api/users -> list users (admin only)
export async function GET(req) {
  try {
    await requireAdmin(req);
    const rows = await query("SELECT id, username, department, created_at FROM users ORDER BY id ASC");
    return NextResponse.json(rows);
  } catch (err) {
    if (err.message === 'NO_TOKEN') return NextResponse.json({ error: 'ไม่พบ token' }, { status: 401 });
    if (err.message === 'NOT_ADMIN') return NextResponse.json({ error: 'สิทธิ์ไม่เพียงพอ' }, { status: 403 });
    console.error('List users error:', err);
    return NextResponse.json({ error: 'เกิดข้อผิดพลาด' }, { status: 500 });
  }
}

// PUT /api/users -> update user (password and/or department) admin only
export async function PUT(req) {
  try {
    await requireAdmin(req);
    const body = await req.json();
    const { id, password, department } = body;
    if (!id) return NextResponse.json({ error: 'ต้องมี id' }, { status: 400 });

    const updates = [];
    const params = [];

    if (password && password.trim()) {
      const hashed = await bcrypt.hash(password.trim(), 10);
      updates.push('password = ?');
      params.push(hashed);
    }
    if (department && department.trim()) {
      updates.push('department = ?');
      params.push(department.trim());
    }
    if (!updates.length) return NextResponse.json({ error: 'ไม่มีข้อมูลที่จะอัปเดต' }, { status: 400 });

    params.push(id);
    await query(`UPDATE users SET ${updates.join(', ')} WHERE id = ?`, params);
    return NextResponse.json({ message: 'อัปเดตผู้ใช้สำเร็จ' });
  } catch (err) {
    if (err.message === 'NO_TOKEN') return NextResponse.json({ error: 'ไม่พบ token' }, { status: 401 });
    if (err.message === 'NOT_ADMIN') return NextResponse.json({ error: 'สิทธิ์ไม่เพียงพอ' }, { status: 403 });
    console.error('Update user error:', err);
    return NextResponse.json({ error: 'เกิดข้อผิดพลาด' }, { status: 500 });
  }
}

// DELETE /api/users -> delete user (admin only)
export async function DELETE(req) {
  try {
    await requireAdmin(req);
    const { id } = await req.json();
    if (!id) return NextResponse.json({ error: 'ต้องมี id' }, { status: 400 });

    // Prevent deleting adminscrap
    const rows = await query('SELECT username FROM users WHERE id = ?', [id]);
    if (!rows.length) return NextResponse.json({ error: 'ไม่พบผู้ใช้' }, { status: 404 });
    if (rows[0].username === 'adminscrap') {
      return NextResponse.json({ error: 'ห้ามลบ adminscrap' }, { status: 400 });
    }

    await query('DELETE FROM users WHERE id = ?', [id]);
    return NextResponse.json({ message: 'ลบผู้ใช้สำเร็จ' });
  } catch (err) {
    if (err.message === 'NO_TOKEN') return NextResponse.json({ error: 'ไม่พบ token' }, { status: 401 });
    if (err.message === 'NOT_ADMIN') return NextResponse.json({ error: 'สิทธิ์ไม่เพียงพอ' }, { status: 403 });
    console.error('Delete user error:', err);
    return NextResponse.json({ error: 'เกิดข้อผิดพลาด' }, { status: 500 });
  }
}
