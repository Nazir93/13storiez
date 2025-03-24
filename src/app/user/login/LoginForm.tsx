import React, { useState } from 'react';
import { useRouter } from 'next/navigation'; // Используем useRouter из next/navigation
import axios, { AxiosError } from 'axios';  // Импортируем AxiosError для правильной типизации

// Тип данных для ошибок, которые могут быть в response.data
interface ErrorResponse {
  error: string;  // Ожидаем, что в ответе будет объект с полем `error`
}

const LoginForm = () => {
  const router = useRouter();  // Хук для работы с маршрутизацией
  const [showEmailLogin, setShowEmailLogin] = useState(false);
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);

  // Сабмит формы для регистрации по телефону
  const handlePhoneSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    console.log('Login by phone:', { phone });
    // Отправить запрос на сервер для входа по телефону
  };

  // Сабмит формы для регистрации по email
  const handleEmailSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    try {
      const response = await axios.post('http://localhost:5000/api/auth/register', {
        email,
        password,
      });

      // Логируем весь ответ для проверки
      console.log('Response from server:', response.data);

      // Если регистрация прошла успешно, получаем токен и сохраняем его в localStorage
      if (response.data.token) {
        localStorage.setItem('authToken', response.data.token); // Сохраняем токен в localStorage
        console.log('Token saved in localStorage:', response.data.token); // Логируем сохраненный токен
      }

      setMessage('Пользователь успешно зарегистрирован!');
      setEmail('');
      setPassword('');

      setTimeout(() => {
        router.push('/dashboard'); // Перенаправление после успешной регистрации
      }, 2000);

    } catch (err) {
      // Уточняем тип ошибки и корректно проверяем наличие response и данных
      if (axios.isAxiosError(err)) {
        const error = err as AxiosError<ErrorResponse>; // Указываем, что ожидаем объект с полем `error`
        // Проверяем наличие error.response и data перед использованием
        setError(error.response?.data?.error || 'Ошибка при регистрации. Попробуйте еще раз.');
        console.error('AxiosError response:', error.response);  // Логируем ошибку для отладки
      } else {
        setError('Неизвестная ошибка. Попробуйте еще раз.');
      }
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      {!showEmailLogin ? (
        <form onSubmit={handlePhoneSubmit} className="bg-white p-6 rounded-lg shadow-md w-full max-w-sm">
          <h2 className="text-2xl font-semibold text-center mb-6">Вход или регистрация</h2>

          <div className="mb-4">
            <label htmlFor="phone" className="block text-sm font-medium text-gray-700">Номер телефона</label>
            <input
              id="phone"
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="mt-1 p-2 w-full border rounded-lg focus:ring focus:ring-indigo-300 focus:outline-none"
              placeholder="+7 XXX XXX XX XX"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full py-2 px-4 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 focus:outline-none focus:ring focus:ring-indigo-300"
          >
            Далее
          </button>

          <p className="mt-4 text-center text-sm text-gray-600">
            <button
              type="button"
              onClick={() => setShowEmailLogin(true)}
              className="text-indigo-600 hover:underline"
            >
              Войти через эл. почту
            </button>
          </p>
        </form>
      ) : (
        <form onSubmit={handleEmailSubmit} className="bg-white p-6 rounded-lg shadow-md w-full max-w-sm">
          <h2 className="text-2xl font-semibold text-center mb-6">Вход</h2>

          {message && <div style={{ color: 'green' }}>{message}</div>}
          {error && <div style={{ color: 'red' }}>{error}</div>}

          <div className="mb-4">
            <label htmlFor="email" className="block text-sm font-medium text-gray-700">E-mail</label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1 p-2 w-full border rounded-lg focus:ring focus:ring-indigo-300 focus:outline-none"
              placeholder="Введите ваш email"
              required
            />
          </div>

          <div className="mb-6">
            <label htmlFor="password" className="block text-sm font-medium text-gray-700">Пароль</label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1 p-2 w-full border rounded-lg focus:ring focus:ring-indigo-300 focus:outline-none"
              placeholder="Введите ваш пароль"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full py-2 px-4 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 focus:outline-none focus:ring focus:ring-indigo-300"
          >
            Войти
          </button>

          <p className="mt-4 text-center text-sm text-gray-600">
            <a href="#" className="text-indigo-600 hover:underline">Восстановить пароль</a>
          </p>

          <p className="mt-4 text-center text-sm text-gray-600">
            <button
              type="button"
              onClick={() => setShowEmailLogin(false)}
              className="text-indigo-600 hover:underline"
            >
              Войти по номеру телефона
            </button>
          </p>
        </form>
      )}
    </div>
  );
};

export default LoginForm;
