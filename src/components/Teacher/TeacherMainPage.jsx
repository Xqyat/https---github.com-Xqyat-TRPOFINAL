import React, { useState } from 'react';

export function TeacherMainPage({ exams, teacherName, setExams }) {
  const myExams = exams.filter(exam => exam.professor === teacherName);
  const [selectedExamId, setSelectedExamId] = useState(null);
  const selectedExam = myExams.find(exam => exam.id === selectedExamId);

  function updateStudent(examId, studentIndex, field, value) {
    setExams(exams => exams.map(exam =>
      exam.id !== examId ? exam :
      { ...exam,
        students: exam.students.map((student, idx) =>
          idx !== studentIndex ? student : { ...student, [field]: value }
        )
      }
    ));
  }

  return (
    <div style={{ padding: '32px' }}>
      <h2>Экзамены, где вы преподаватель</h2>
      <ul>
        {myExams.map(exam => (
          <li key={exam.id}>
            <button onClick={() => setSelectedExamId(exam.id)}>
              {exam.subject} ({exam.group}) — {exam.date} {exam.time}
            </button>
          </li>
        ))}
      </ul>
      {selectedExam && (
        <div style={{ marginTop: 32 }}>
          <h3>Ведомость по экзамену {selectedExam.subject} — {selectedExam.date} {selectedExam.time}</h3>
          <table>
            <thead>
              <tr>
                <th>ФИО</th>
                <th>Явка</th>
                <th>Оценка</th>
                <th>Комментарий</th>
              </tr>
            </thead>
            <tbody>
              {(selectedExam.students || []).map((student, idx) => (
                <tr key={idx}>
                  <td>{student.fio}</td>
                  <td>
                    <input
                      type="checkbox"
                      checked={!!student.present}
                      onChange={e => updateStudent(selectedExam.id, idx, 'present', e.target.checked)}
                    />
                  </td>
                  <td>
                    <input
                      type="text"
                      value={student.grade || ''}
                      onChange={e => updateStudent(selectedExam.id, idx, 'grade', e.target.value)}
                    />
                  </td>
                  <td>
                    <input
                      type="text"
                      value={student.comment || ''}
                      onChange={e => updateStudent(selectedExam.id, idx, 'comment', e.target.value)}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {!selectedExam && <p>Выберите экзамен для работы с ведомостью и отметкой студентов.</p>}
    </div>
  );
}
