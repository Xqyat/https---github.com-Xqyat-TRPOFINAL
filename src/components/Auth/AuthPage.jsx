import React, { useState } from 'react';
import { storage } from '../../utils/storage';
import './AuthPage.css';

export function AuthPage({ onLogin }) {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({
    login: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: 'student', // student | teacher | admin
  });
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (isLogin) {
      const users = storage.getUsers();
      const user = users.find(
        (u) => u.login === formData.login && u.password === formData.password
      );
      if (user) {
        storage.setUser(user);
        onLogin(user);
      } else {
        setError('Неверный логин или пароль');
      }
    } else {
      if (formData.password !== formData.confirmPassword) {
        setError('Пароли не совпадают');
        return;
      }

      const users = storage.getUsers();
      if (users.find((u) => u.login === formData.login)) {
        setError('Пользователь с таким логином уже существует');
        return;
      }

      const newUser = {
        login: formData.login,
        email: formData.email,
        password: formData.password,
        fio: '',
        group: '',
        course: '',
        role: formData.role,
      };

      storage.addUser(newUser);
      storage.setUser(newUser);
      onLogin(newUser);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-container">
        <h1>{isLogin ? 'Вход' : 'Регистрация'}</h1>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Логин"
            value={formData.login}
            onChange={(e) =>
              setFormData({ ...formData, login: e.target.value })
            }
            required
          />
          {!isLogin && (
            <input
              type="email"
              placeholder="Email"
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
              required
            />
          )}
          <input
            type="password"
            placeholder="Пароль"
            value={formData.password}
            onChange={(e) =>
              setFormData({ ...formData, password: e.target.value })
            }
            required
          />
          {!isLogin && (
            <input
              type="password"
              placeholder="Подтвердите пароль"
              value={formData.confirmPassword}
              onChange={(e) =>
                setFormData({ ...formData, confirmPassword: e.target.value })
              }
              required
            />
          )}
          {!isLogin && (
            <select
              value={formData.role}
              onChange={(e) =>
                setFormData({ ...formData, role: e.target.value })
              }
              style={{ width: '100%', marginBottom: 15, padding: '12px' }}
            >
              <option value="student">Студент</option>
              <option value="teacher">Учитель</option>
              <option value="admin">Администратор</option>
            </select>
          )}
          {error && <div className="error">{error}</div>}
          <button type="submit">
            {isLogin ? 'Войти' : 'Зарегистрироваться'}
          </button>
        </form>
        <p className="auth-toggle">
          {isLogin ? 'Нет аккаунта? ' : 'Уже есть аккаунт? '}
          <span onClick={() => setIsLogin(!isLogin)}>
            {isLogin ? 'Зарегистрироваться' : 'Войти'}
          </span>
        </p>
      </div>
    </div>
  );
}
