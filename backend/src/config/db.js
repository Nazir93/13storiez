// config/db.js
import pkg from 'pg';
import dotenv from 'dotenv';

dotenv.config();

const { Pool } = pkg;

const pool = new Pool({
    user: process.env.PG_USER,
    host: process.env.PG_HOST,
    database: process.env.PG_DATABASE,
    password: process.env.PG_PASSWORD,
    port: process.env.PG_PORT || 5432,
    ssl: process.env.PG_SSL === 'true', // Поддержка SSL
});

// Устанавливаем схему по умолчанию
pool.on('connect', (client) => {
    client.query('SET search_path TO shop;') // Указываем схему по умолчанию
        .then(() => console.log('Схема shop установлена по умолчанию'))
        .catch((err) => console.error('Ошибка установки схемы:', err));
});

// Логирование ошибок пула
pool.on('error', (err) => {
    console.error('Необработанная ошибка соединения с базой данных:', err);
});

// Пример асинхронной проверки подключения
const testConnection = async () => {
    try {
        await pool.connect();
        console.log('Успешное подключение к базе данных');
    } catch (err) {
        console.error('Ошибка подключения к базе данных:', err);
    }
};

testConnection();

// Экспорт по умолчанию
export default pool;
