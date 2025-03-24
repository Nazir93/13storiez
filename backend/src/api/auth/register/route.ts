// app/api/auth/register/route.ts

import { NextRequest, NextResponse } from 'next/server';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcrypt';
import pool from '../../../config/db'; // Убедитесь, что путь правильный





export async function POST(request: NextRequest) {
  // Применение CORS
  

  try {
    const { email, password } = await request.json(); // Удалили `name`

    if (!email || !password) {
      return NextResponse.json({ error: 'Все поля обязательны!' }, { status: 400 });
    }

    // Хешируем пароль и сохраняем в БД
    const hashedPassword = await bcrypt.hash(password, 10);
    const result = await pool.query(
      'INSERT INTO shop.users (email, password) VALUES ($1, $2) RETURNING *',
      [email, hashedPassword]
    );

    const user = result.rows[0];
    const token = jwt.sign(
      { id: user.id, email: user.email },
      process.env.JWT_SECRET as string,
      { expiresIn: '1h' }
    );

    return NextResponse.json(
      {
        message: 'Пользователь успешно зарегистрирован!',
        token,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Ошибка при регистрации:', error);
    return NextResponse.json({ error: 'Ошибка при регистрации' }, { status: 500 });
  }
}
