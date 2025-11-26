import React, { useState } from 'react';
import './HomePage.css';

export function HomePage({ exams, user }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterSubject, setFilterSubject] = useState('');

  const userExams = exams.filter(exam => exam.group === user.group);
  const now = new Date();
  
  const upcomingExams = userExams
    .filter(exam => new Date(exam.date) >= now)
    .sort((a, b) => new Date(a.date) - new Date(b.date))
    .slice(0, 3);

  const allUpcomingExams = userExams
    .filter(exam => new Date(exam.date) >= now)
    .filter(exam => {
      const matchesSearch = exam.subject.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesFilter = filterSubject === '' || exam.subject === filterSubject;
      return matchesSearch && matchesFilter;
    })
    .sort((a, b) => new Date(a.date) - new Date(b.date));

  const subjects = [...new Set(userExams.map(exam => exam.subject))];

  return (
    <div className="home-page">
      <h2>Ближайшие экзамены</h2>
      <div className="upcoming-exams">
        {upcomingExams.map(exam => (
          <div key={exam.id} className="exam-card">
            <h3>{exam.subject}</h3>
            <p>{new Date(exam.date).toLocaleDateString('ru-RU')} в {exam.time}</p>
          </div>
        ))}
      </div>

      <h2>Список экзаменов</h2>
      <div className="search-filter">
        <button className="filter-btn">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <line x1="4" y1="21" x2="4" y2="14"></line>
            <line x1="4" y1="10" x2="4" y2="3"></line>
            <line x1="12" y1="21" x2="12" y2="12"></line>
            <line x1="12" y1="8" x2="12" y2="3"></line>
            <line x1="20" y1="21" x2="20" y2="16"></line>
            <line x1="20" y1="12" x2="20" y2="3"></line>
          </svg>
        </button>
        <div className="search-box">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
            <circle cx="11" cy="11" r="8"></circle>
            <path d="m21 21-4.35-4.35"></path>
          </svg>
          <input
            type="text"
            placeholder="Поиск..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <select 
          value={filterSubject} 
          onChange={(e) => setFilterSubject(e.target.value)}
          className="filter-select"
        >
          <option value="">Все предметы</option>
          {subjects.map(subject => (
            <option key={subject} value={subject}>{subject}</option>
          ))}
        </select>
      </div>

      <div className="exams-list">
        <table>
          <thead>
            <tr>
              <th>№</th>
              <th>Предмет</th>
              <th>Дата и время</th>
              <th>Аудитория</th>
              <th>Преподаватель</th>
            </tr>
          </thead>
          <tbody>
            {allUpcomingExams.map((exam, index) => (
              <tr key={exam.id}>
                <td>{index + 1}</td>
                <td>{exam.subject}</td>
                <td>{new Date(exam.date).toLocaleDateString('ru-RU')} {exam.time}</td>
                <td>{exam.auditorium}</td>
                <td>{exam.professor}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
