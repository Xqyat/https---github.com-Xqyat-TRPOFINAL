import React, { useState } from 'react';

const normalizeGroups = (groupsStr) =>
  groupsStr
    .split(',')
    .map((g) => g.trim())
    .filter(Boolean);

export function AdminExamTable({ exams, setExams, onLogout }) {
  const [editExamId, setEditExamId] = useState(null);
  const [form, setForm] = useState({});
  const [showAdd, setShowAdd] = useState(false);

  const handleDelete = (id) => {
    setExams(exams.filter((exam) => exam.id !== id));
  };

  const handleEdit = (exam) => {
    setEditExamId(exam.id);
    setForm({
      ...exam,
      groups: Array.isArray(exam.groups) ? exam.groups.join(', ') : exam.groups,
    });
  };

  const handleSaveEdit = () => {
    setExams(
      exams.map((exam) =>
        exam.id === editExamId
          ? { ...exam, ...form, groups: normalizeGroups(form.groups || '') }
          : exam
      )
    );
    setEditExamId(null);
    setForm({});
  };

  const handleAdd = (e) => {
    e.preventDefault();
    const newExam = {
      ...form,
      id: Date.now(),
      groups: normalizeGroups(form.groups || ''),
      students: [],
    };
    setExams([...exams, newExam]);
    setShowAdd(false);
    setForm({});
  };

  return (
    <div style={{ padding: '32px' }}>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: 16,
        }}
      >
        <h2>Управление экзаменами (Администратор)</h2>
        <button
          onClick={onLogout}
          style={{
            padding: '8px 18px',
            background: '#e74c3c',
            color: 'white',
            border: 'none',
            borderRadius: 5,
            cursor: 'pointer',
          }}
        >
          Выйти
        </button>
      </div>

      <button onClick={() => setShowAdd(true)}>Добавить экзамен</button>

      {showAdd && (
        <form onSubmit={handleAdd} style={{ margin: '16px 0', display: 'grid', gap: 8 }}>
          <input
            placeholder="Предмет"
            required
            value={form.subject || ''}
            onChange={(e) => setForm({ ...form, subject: e.target.value })}
          />
          <input
            type="date"
            required
            value={form.date || ''}
            onChange={(e) => setForm({ ...form, date: e.target.value })}
          />
          <input
            placeholder="Время"
            required
            value={form.time || ''}
            onChange={(e) => setForm({ ...form, time: e.target.value })}
          />
          <input
            placeholder="Аудитория"
            required
            value={form.auditorium || ''}
            onChange={(e) => setForm({ ...form, auditorium: e.target.value })}
          />
          <input
            placeholder="Группы (ИС-21, ИС-22)"
            required
            value={form.groups || ''}
            onChange={(e) => setForm({ ...form, groups: e.target.value })}
          />
          <input
            placeholder="Преподаватель (логин)"
            required
            value={form.professor || ''}
            onChange={(e) => setForm({ ...form, professor: e.target.value })}
          />
          <button type="submit">Сохранить</button>
        </form>
      )}

      <table>
        <thead>
          <tr>
            <th>Предмет</th>
            <th>Дата</th>
            <th>Время</th>
            <th>Аудитория</th>
            <th>Группы</th>
            <th>Преподаватель</th>
            <th>Действия</th>
          </tr>
        </thead>
        <tbody>
          {exams.map((exam) => (
            <tr key={exam.id}>
              {editExamId === exam.id ? (
                <>
                  <td>
                    <input
                      value={form.subject || ''}
                      onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    />
                  </td>
                  <td>
                    <input
                      type="date"
                      value={form.date || ''}
                      onChange={(e) => setForm({ ...form, date: e.target.value })}
                    />
                  </td>
                  <td>
                    <input
                      value={form.time || ''}
                      onChange={(e) => setForm({ ...form, time: e.target.value })}
                    />
                  </td>
                  <td>
                    <input
                      value={form.auditorium || ''}
                      onChange={(e) =>
                        setForm({ ...form, auditorium: e.target.value })
                      }
                    />
                  </td>
                  <td>
                    <input
                      value={form.groups || ''}
                      onChange={(e) => setForm({ ...form, groups: e.target.value })}
                    />
                  </td>
                  <td>
                    <input
                      value={form.professor || ''}
                      onChange={(e) =>
                        setForm({ ...form, professor: e.target.value })
                      }
                    />
                  </td>
                  <td>
                    <button onClick={handleSaveEdit}>Сохранить</button>
                    <button onClick={() => setEditExamId(null)}>Отмена</button>
                  </td>
                </>
              ) : (
                <>
                  <td>{exam.subject}</td>
                  <td>{exam.date}</td>
                  <td>{exam.time}</td>
                  <td>{exam.auditorium}</td>
                  <td>
                    {Array.isArray(exam.groups)
                      ? exam.groups.join(', ')
                      : exam.groups}
                  </td>
                  <td>{exam.professor}</td>
                  <td>
                    <button onClick={() => handleEdit(exam)}>Редактировать</button>
                    <button onClick={() => handleDelete(exam.id)}>Удалить</button>
                  </td>
                </>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
