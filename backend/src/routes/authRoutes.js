import express from 'express';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import pool from '../config/db.js'; // Подключение к базе данных
import { protectRoute } from '../middleware/authMiddleware.js'; // Middleware для проверки токена

const router = express.Router();

// Регистрация пользователя
router.post('/register', async (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({ error: 'Email и пароль обязательны!' });
    }

    try {
        const userCheck = await pool.query('SELECT * FROM shop.users WHERE email = $1', [email]);
        if (userCheck.rows.length > 0) {
            return res.status(400).json({ error: 'Пользователь с таким email уже существует!' });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const result = await pool.query(
            'INSERT INTO shop.users (email, password) VALUES ($1, $2) RETURNING *',
            [email, hashedPassword]
        );

        const user = result.rows[0];
        const token = jwt.sign({ id: user.id, email: user.email }, process.env.JWT_SECRET, {
            expiresIn: '7d',
        });

        res.status(201).json({ message: 'Пользователь успешно зарегистрирован!', token });
    } catch (error) {
        console.error('Ошибка при регистрации:', error);
        res.status(500).json({ error: 'Ошибка сервера. Попробуйте позже.' });
    }
});

// Вход пользователя
router.post('/login', async (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({ error: 'Email и пароль обязательны!' });
    }

    try {
        const result = await pool.query('SELECT * FROM shop.users WHERE email = $1', [email]);
        const user = result.rows[0];

        if (!user) {
            return res.status(404).json({ error: 'Пользователь не найден!' });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(401).json({ error: 'Неверный пароль!' });
        }

        const token = jwt.sign({ id: user.id, email: user.email }, process.env.JWT_SECRET, {
            expiresIn: '7d',
        });

        res.status(200).json({ message: 'Успешный вход!', token });
    } catch (error) {
        console.error('Ошибка при входе:', error);
        res.status(500).json({ error: 'Ошибка сервера. Попробуйте позже.' });
    }
});

// Защищённый маршрут
router.get('/protected', protectRoute, (req, res) => {
    res.status(200).json({
        message: 'Вы успешно получили доступ к защищённому маршруту!',
        user: req.user,
    });
});

export default router;
