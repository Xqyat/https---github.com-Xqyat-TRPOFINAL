import React, { useState } from 'react';
import { storage } from '../../utils/storage';
import './Profile.css';

export function ProfilePage({ user, onUpdate }) {
  const [formData, setFormData] = useState({
    fio: user.fio || '',
    group: user.group || '',
    course: user.course || '',
    email: user.email || '',
    login: user.login || ''
  });
  const [message, setMessage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const updatedUser = { ...user, ...formData };
    storage.updateUser(updatedUser);
    onUpdate(updatedUser);
    setMessage('Профиль успешно обновлён!');
    setTimeout(() => setMessage(''), 3000);
  };

  return (
    <div className="profile-page">
      <div className="profile-container">
        <h1>Профиль</h1>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>ФИО</label>
            <input
              type="text"
              value={formData.fio}
              onChange={(e) => setFormData({...formData, fio: e.target.value})}
              required
            />
          </div>
          <div className="form-group">
            <label>Группа</label>
            <input
              type="text"
              value={formData.group}
              onChange={(e) => setFormData({...formData, group: e.target.value})}
              required
            />
          </div>
          <div className="form-group">
            <label>Курс</label>
            <input
              type="text"
              value={formData.course}
              onChange={(e) => setFormData({...formData, course: e.target.value})}
              required
            />
          </div>
          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
              required
            />
          </div>
          <div className="form-group">
            <label>Логин</label>
            <input
              type="text"
              value={formData.login}
              onChange={(e) => setFormData({...formData, login: e.target.value})}
              required
            />
          </div>
          {message && <div className="success-message">{message}</div>}
          <button type="submit">Сохранить</button>
        </form>
      </div>
    </div>
  );
}
