import express from 'express';
import cors from 'cors'; // Для разрешения кросс-доменных запросов
import dotenv from 'dotenv';
import userRoutes from './routes/authRoutes.js'; // Подключаем роуты для пользователей
import productRoutes from './api/products/productRoutes.js'; // Подключаем роуты для продуктов
import completeLookRoutes from './routes/completeLookRoutes.js'; // Маршруты для Complete Look
import menuRoutes from './routes/menuRoutes.js'; // Маршруты для меню
import filterRoutes from './routes/filterRoutes.js'; // Маршруты для фильтров
import pool from './config/db.js'; // Подключение к PostgreSQL
import stylistIdeaRoutes from './routes/stylistIdeaRoutes.js';

dotenv.config(); // Загружаем переменные окружения

const app = express();

// Проверка подключения к базе данных
(async () => {
  try {
    await pool.connect();
    console.log('Подключение к PostgreSQL успешно установлено');
  } catch (err) {
    console.error('Ошибка подключения к PostgreSQL:', err);
    process.exit(1); // Завершаем процесс при ошибке подключения
  }
})();

// Миддлвары
app.use(cors()); // Разрешаем кросс-доменные запросы
app.use(express.json()); // Для парсинга JSON данных

// Подключаем маршруты
app.use('/api/auth', userRoutes); // Все маршруты, связанные с пользователями
app.use('/api/products', productRoutes); // Все маршруты, связанные с продуктами
app.use('/api/products', completeLookRoutes); // Перенос маршрута Complete Look в правильное место
app.use('/api/menu', menuRoutes); // Подключение маршрутов для меню
app.use('/api/filters', filterRoutes); // Подключение маршрутов для фильтров
app.use('/api/stylist-ideas', stylistIdeaRoutes);

// Обработка несуществующих маршрутов
app.use((req, res, next) => {
  res.status(404).json({ message: 'Маршрут не найден' });
});

// Обработка ошибок сервера
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: 'Внутренняя ошибка сервера' });
});

const PORT = process.env.PORT || 5000;

// Запускаем сервер
app.listen(PORT, () => {
  console.log(`Сервер запущен на порту ${PORT}`);
});
