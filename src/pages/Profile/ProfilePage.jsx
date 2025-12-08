import React, { useState } from 'react';
import { storage } from '../../utils/storage';
import './Profile.css';

const COURSE_GROUPS = {
  1: ['ИС-11', 'ИС-12', 'ИС-13', 'ИС-14', 'ИС-15', 'ИС-16', 'ИС-17'],
  2: ['ИС-21', 'ИС-22', 'ИС-23', 'ИС-24', 'ИС-25', 'ИС-26', 'ИС-27'],
  3: ['ИС-31', 'ИС-32', 'ИС-33', 'ИС-34', 'ИС-35', 'ИС-36', 'ИС-37'],
  4: ['ИС-41', 'ИС-42', 'ИС-43', 'ИС-44', 'ИС-45', 'ИС-46', 'ИС-47'],
};

export function ProfilePage({ user, onUpdate }) {
  const [formData, setFormData] = useState({
    fio: user.fio || '',
    course: user.course || '',
    group: user.group || '',
    email: user.email || '',
    login: user.login || '',
  });
  const [message, setMessage] = useState('');

  const availableGroups = formData.course
    ? COURSE_GROUPS[formData.course] || []
    : [];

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
              onChange={(e) =>
                setFormData({ ...formData, fio: e.target.value })
              }
              required
            />
          </div>

          <div className="form-group">
            <label>Курс</label>
            <select
              value={formData.course}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  course: e.target.value,
                  group: '',
                })
              }
              required
            >
              <option value="">Выберите курс</option>
              <option value="1">1 курс</option>
              <option value="2">2 курс</option>
              <option value="3">3 курс</option>
              <option value="4">4 курс</option>
            </select>
          </div>

          <div className="form-group">
            <label>Группа</label>
            <select
              value={formData.group}
              onChange={(e) =>
                setFormData({ ...formData, group: e.target.value })
              }
              required
              disabled={!formData.course}
            >
              <option value="">
                {formData.course ? 'Выберите группу' : 'Сначала выберите курс'}
              </option>
              {availableGroups.map((g) => (
                <option key={g} value={g}>
                  {g}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
              required
            />
          </div>

          <div className="form-group">
            <label>Логин</label>
            <input
              type="text"
              value={formData.login}
              onChange={(e) =>
                setFormData({ ...formData, login: e.target.value })
              }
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
