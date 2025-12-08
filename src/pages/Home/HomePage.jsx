import React, { useState } from 'react';
import './HomePage.css';

export const teachersDirectory = {
  ivanov: 'Иванов И.И.',
  petrova: 'Петрова А.С.',
  sidorov: 'Сидоров П.К.',
  smirnova: 'Смирнова О.В.'
};

export function HomePage({ exams, user }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterSubject, setFilterSubject] = useState('');
  const [filterDate, setFilterDate] = useState('');
  const [filterAuditorium, setFilterAuditorium] = useState('');
  const [filterProfessor, setFilterProfessor] = useState('');


  const userExams = exams.filter((exam) =>
    Array.isArray(exam.groups)
      ? exam.groups.includes(user.group)
      : exam.group === user.group
  );

  const now = new Date();

  const subjects = [...new Set(userExams.map((exam) => exam.subject))];
  const auditoriums = [...new Set(userExams.map((exam) => exam.auditorium))];
  const professors = [...new Set(userExams.map((exam) => exam.professor))];
  const dates = [...new Set(userExams.map((exam) => exam.date))];

  const upcomingExams = userExams
    .filter((exam) => new Date(exam.date) >= now)
    .sort((a, b) => new Date(a.date) - new Date(b.date))
    .slice(0, 3);

  const allUpcomingExams = userExams
    .filter((exam) => new Date(exam.date) >= now)
    .filter((exam) => {
      const matchesSubject =
        !filterSubject || exam.subject === filterSubject;
      const matchesDate = !filterDate || exam.date === filterDate;
      const matchesAuditorium =
        !filterAuditorium || exam.auditorium === filterAuditorium;
      const matchesProfessor =
        !filterProfessor || exam.professor === filterProfessor;
      const matchesSearch = exam.subject
        .toLowerCase()
        .includes(searchQuery.toLowerCase());

      return (
        matchesSubject &&
        matchesDate &&
        matchesAuditorium &&
        matchesProfessor &&
        matchesSearch
      );
    })
    .sort((a, b) => new Date(a.date) - new Date(b.date));

  return (
    <div className="home-page">
      <h2>Ближайшие экзамены</h2>
      <div className="upcoming-exams">
        {upcomingExams.map((exam) => (
          <div key={exam.id} className="exam-card">
            <h3>{exam.subject}</h3>
            <p>
              {new Date(exam.date).toLocaleDateString('ru-RU')} в {exam.time}
            </p>
          </div>
        ))}
      </div>

      <h2>Список экзаменов</h2>
      <div className="search-filter">
        <select
          value={filterSubject}
          onChange={(e) => setFilterSubject(e.target.value)}
          className="filter-select"
        >
          <option value="">Все предметы</option>
          {subjects.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>

        <select
          value={filterDate}
          onChange={(e) => setFilterDate(e.target.value)}
          className="filter-select"
        >
          <option value="">Любая дата</option>
          {dates.map((d) => (
            <option key={d} value={d}>
              {new Date(d).toLocaleDateString('ru-RU')}
            </option>
          ))}
        </select>

        <select
          value={filterAuditorium}
          onChange={(e) => setFilterAuditorium(e.target.value)}
          className="filter-select"
        >
          <option value="">Любая аудитория</option>
          {auditoriums.map((a) => (
            <option key={a} value={a}>
              {a}
            </option>
          ))}
        </select>

        <select
          value={filterProfessor}
          onChange={(e) => setFilterProfessor(e.target.value)}
          className="filter-select"
        >
          <option value="">Любой преподаватель</option>
          {professors.map((p) => (
            <option key={p} value={p}>
              {p}
            </option>
          ))}
        </select>

        <div className="search-box">
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
          >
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
                <td>
                  {new Date(exam.date).toLocaleDateString('ru-RU')}{' '}
                  {exam.time}
                </td>
                <td>{exam.auditorium}</td>
                <td>{teachersDirectory[exam.professor] || exam.professor}</td>
              </tr>
            ))}
            {allUpcomingExams.length === 0 && (
              <tr>
                <td colSpan={5}>Экзаменов не найдено</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
