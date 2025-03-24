'use client';

import React from 'react';
import LoginForm from './LoginForm';  // Импортируем компонент LoginForm
import Headerr from '@/components/Headerr'; // Импортируем компонент Header
import Footer from '@/components/Footer'; // Импортируем компонент Footer

const LoginPage = () => {
  return (
    <div>
      {/* Добавляем Header */}
      <Headerr />

      {/* Основной контент страницы */}
      <main className="min-h-screen flex flex-col justify-center items-center bg-gray-100">
        <h1 className="text-4xl font-bold mb-6">Вход</h1>
        <LoginForm />  {/* Рендерим компонент формы входа */}
      </main>

      {/* Добавляем Footer */}
      <Footer />
    </div>
  );
};

export default LoginPage;
