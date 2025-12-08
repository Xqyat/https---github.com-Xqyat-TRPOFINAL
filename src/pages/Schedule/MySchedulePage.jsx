import React, { useState } from 'react';
import * as XLSX from 'xlsx';
import './MySchedulePage.css';

export const teachersDirectory = {
  ivanov: 'Иванов И.И.',
  petrova: 'Петрова А.С.',
  sidorov: 'Сидоров П.К.',
  smirnova: 'Смирнова О.В.'
};

export function MySchedulePage({ exams, user }) {
  const [searchQuery, setSearchQuery] = useState('');

  const userExams = exams
    .filter(exam =>
      Array.isArray(exam.groups)
        ? exam.groups.includes(user.group)
        : exam.group === user.group
    )
    .filter(exam =>
      exam.subject.toLowerCase().includes(searchQuery.toLowerCase())
    )
    .sort((a, b) => new Date(a.date) - new Date(b.date));

  const exportToExcel = () => {
    const worksheetData = [
      ['№', 'Предмет', 'Дата и время', 'Аудитория', 'Преподаватель'],
      ...userExams.map((exam, index) => [
        index + 1,
        exam.subject,
        `${new Date(exam.date).toLocaleDateString('ru-RU')} ${exam.time}`,
        exam.auditorium,
        teachersDirectory[exam.professor] || exam.professor,
      ]),
    ];

    const worksheet = XLSX.utils.aoa_to_sheet(worksheetData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Расписание экзаменов');
    XLSX.writeFile(workbook, 'мое_расписание_экзаменов.xlsx');
  };

  return (
    <div className="my-schedule-page">
      <h2>Моё расписание</h2>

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
      </div>

      <div className="schedule-table">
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
            {userExams.map((exam, index) => (
              <tr key={exam.id}>
                <td>{index + 1}</td>
                <td>{exam.subject}</td>
                <td>
                  {new Date(exam.date).toLocaleDateString('ru-RU')} {exam.time}
                </td>
                <td>{exam.auditorium}</td>
                <td>{teachersDirectory[exam.professor] || exam.professor}</td>
              </tr>
            ))}
            {userExams.length === 0 && (
              <tr>
                <td colSpan={5}>Экзаменов не найдено</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <button className="export-btn" onClick={exportToExcel}>
        Экспорт
      </button>
    </div>
  );
}
