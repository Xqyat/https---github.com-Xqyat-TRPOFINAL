import React, { useState } from 'react';
import { studentsByGroup } from '../../data/studentsByGroup';

export function TeacherMainPage({ exams, teacherName, setExams, onLogout }) {
  const myExams = exams.filter((exam) => exam.professor === teacherName);

  const [selectedExamId, setSelectedExamId] = useState(null);
  const [selectedGroup, setSelectedGroup] = useState('');

  const selectedExam = myExams.find((e) => e.id === selectedExamId);

  const ensureStudentsForExam = (exam) => {
    if (!exam) return exam;
    if (exam.students && exam.students.length > 0) return exam;

    const groups = exam.groups || [];
    const students = [];
    groups.forEach((g) => {
      (studentsByGroup[g] || []).forEach((fio) => {
        students.push({
          fio,
          group: g,
          present: false,
          mark: '',
          comment: '',
        });
      });
    });

    const updatedExam = { ...exam, students };
    setExams((prev) =>
      prev.map((e) => (e.id === exam.id ? updatedExam : e))
    );
    return updatedExam;
  };

  const effectiveExam = ensureStudentsForExam(selectedExam);
  const groupsOfExam = effectiveExam?.groups || [];

  const studentsToShow =
    effectiveExam && selectedGroup
      ? effectiveExam.students.filter((s) => s.group === selectedGroup)
      : [];

  const updateStudent = (examId, indexInExam, field, value) => {
    setExams((prev) =>
      prev.map((exam) =>
        exam.id !== examId
          ? exam
          : {
              ...exam,
              students: exam.students.map((st, idx) =>
                idx === indexInExam ? { ...st, [field]: value } : st
              ),
            }
      )
    );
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
        <div>
          <h2>Экзамены, где вы преподаватель</h2>
          <p>Выберите экзамен для работы с ведомостью и отметкой студентов.</p>
        </div>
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

      <ul>
        {myExams.map((exam) => (
          <li key={exam.id}>
            <button
              onClick={() => {
                setSelectedExamId(exam.id);
                setSelectedGroup('');
              }}
            >
              {exam.subject} (
              {Array.isArray(exam.groups) ? exam.groups.join(', ') : exam.groups}
              ) — {exam.date} {exam.time}
            </button>
          </li>
        ))}
      </ul>

      {effectiveExam && (
        <div style={{ marginTop: 32 }}>
          <h3>
            Ведомость: {effectiveExam.subject} — {effectiveExam.date}{' '}
            {effectiveExam.time}
          </h3>

          <div style={{ margin: '16px 0' }}>
            <label>Группа:&nbsp;</label>
            <select
              value={selectedGroup}
              onChange={(e) => setSelectedGroup(e.target.value)}
            >
              <option value="">Выберите группу</option>
              {groupsOfExam.map((g) => (
                <option key={g} value={g}>
                  {g}
                </option>
              ))}
            </select>
          </div>

          {selectedGroup && (
            <table>
              <thead>
                <tr>
                  <th>ФИО</th>
                  <th>Группа</th>
                  <th>Я/НЯ</th>
                  <th>Оценка</th>
                  <th>Комментарий</th>
                </tr>
              </thead>
              <tbody>
                {studentsToShow.map((st) => {
                  const indexInExam = effectiveExam.students.findIndex(
                    (s) => s.fio === st.fio && s.group === st.group
                  );
                  return (
                    <tr key={st.fio + st.group}>
                      <td>{st.fio}</td>
                      <td>{st.group}</td>
                      <td>
                        <select
                          value={st.present ? 'Я' : 'Н'}
                          onChange={(e) =>
                            updateStudent(
                              effectiveExam.id,
                              indexInExam,
                              'present',
                              e.target.value === 'Я'
                            )
                          }
                        >
                          <option value="Я">Я</option>
                          <option value="Н">НЯ</option>
                        </select>
                      </td>
                      <td>
                        <input
                          type="text"
                          value={st.mark || ''}
                          onChange={(e) =>
                            updateStudent(
                              effectiveExam.id,
                              indexInExam,
                              'mark',
                              e.target.value
                            )
                          }
                        />
                      </td>
                      <td>
                        <input
                          type="text"
                          value={st.comment || ''}
                          onChange={(e) =>
                            updateStudent(
                              effectiveExam.id,
                              indexInExam,
                              'comment',
                              e.target.value
                            )
                          }
                        />
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}

          {!selectedGroup && (
            <p>Сначала выберите группу, чтобы увидеть список студентов.</p>
          )}
        </div>
      )}
    </div>
  );
}
