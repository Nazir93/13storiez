"use client"; 

import { useEffect } from 'react';
import { useRouter } from 'next/navigation'; // Используем новый хук из next/navigation

const Dashboard = () => {
    const router = useRouter();

    useEffect(() => {
        const checkAuth = async () => {
            if (typeof window === 'undefined') return; // Проверяем, что код выполняется на клиенте

            const token = localStorage.getItem('authToken');

            if (!token) {
                console.error('Токен отсутствует!');
                router.push('/login'); // Перенаправляем на страницу входа
                return;
            }

            try {
                const response = await fetch('http://localhost:5000/api/auth/protected', {
                    method: 'GET',
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                });

                if (!response.ok) {
                    throw new Error('Неверный токен');
                }

                const data = await response.json();
                console.log('Данные пользователя:', data);
            } catch (err) {
                console.error('Ошибка проверки токена:', (err as Error).message); // Типизация ошибки
                router.push('/login'); // Перенаправляем на страницу входа
            }
        };

        checkAuth();
    }, [router]);

    return (
        <div>
            <h1>Добро пожаловать в Dashboard!</h1>
            <p>Здесь будет отображаться информация для авторизованных пользователей.</p>
        </div>
    );
};

export default Dashboard;
