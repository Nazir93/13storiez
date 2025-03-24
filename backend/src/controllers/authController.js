const jwt = require('jsonwebtoken');
const pool = require('../config/db.js');  // Импортируем ваш pool для работы с БД

// Генерация JWT токена
const generateToken = (user) => {
  return jwt.sign(
    { id: user.id, email: user.email },
    process.env.JWT_SECRET,
    { expiresIn: '1h' }
  );
};

// Функция регистрации пользователя
const registerUser = async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password ) {
    return res.status(400).json({ error: 'Все поля обязательны!' });
  }

  try {
    // Хешируем пароль
    const hashedPassword = await bcrypt.hash(password, 10);

    // Сохраняем пользователя в базе данных
    const result = await pool.query(
      'INSERT INTO shop.users (email, password) VALUES ($1, $2, $3) RETURNING *',
      [email, hashedPassword]
    );

    const user = result.rows[0];

    // Генерация JWT токена
    const token = generateToken(user);

    // Отправляем успешный ответ с токеном
    return res.status(201).json({
      message: 'Пользователь успешно зарегистрирован!',
      token,
    });

  } catch (error) {
    console.error('Ошибка при регистрации:', error);
    return res.status(500).json({ error: 'Ошибка при регистрации' });
  }
};

module.exports = { registerUser };
