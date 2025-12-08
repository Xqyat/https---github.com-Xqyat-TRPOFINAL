import React, { useState, useEffect } from 'react';
import { AuthPage } from './components/Auth/AuthPage';
import { Header } from './components/Header/Header';
import { HomePage } from './pages/Home/HomePage';
import { MySchedulePage } from './pages/Schedule/MySchedulePage';
import { ProfilePage } from './pages/Profile/ProfilePage';
import { ProfileSetup } from './pages/Profile/ProfileSetup';
import { NotFoundPage } from './components/NotFound/NotFoundPage';
import { AdminExamTable } from './components/Admin/AdminExamTable';
import { TeacherMainPage } from './components/Teacher/TeacherMainPage';
import { storage } from './utils/storage';
import { initialExams } from './data/initialExams';
import './App.css';

function App() {
  const [currentUser, setCurrentUser] = useState(null);
  const [currentPage, setCurrentPage] = useState('login');
  const [exams, setExams] = useState([]);

  useEffect(() => {
    const user = storage.getUser();
    if (user) {
      setCurrentUser(user);
      setCurrentPage('home');
    }

    let storedExams = storage.getExams();
    if (storedExams.length === 0) {
      storage.setExams(initialExams);
      storedExams = initialExams;
    }
    setExams(storedExams);
  }, []);

  const handleLogout = () => {
    storage.removeUser();
    setCurrentUser(null);
    setCurrentPage('login');
  };

  if (!currentUser) {
    return (
      <div className="App">
        <AuthPage
          onLogin={(user) => {
            setCurrentUser(user);
            setCurrentPage(user.role === 'student' ? 'profile-setup' : 'home');
          }}
        />
      </div>
    );
  }

  if (currentUser.role === 'admin') {
    return (
      <div className="App">
        <AdminExamTable
          exams={exams}
          setExams={(newExams) => {
            setExams(newExams);
            storage.setExams(newExams);
          }}
          onLogout={handleLogout}
        />
      </div>
    );
  }

  
  if (currentUser.role === 'teacher') {
    return (
      <div className="App">
        <TeacherMainPage
          exams={exams}
          teacherName={currentUser.login}
          setExams={(newExams) => {
            setExams(newExams);
            storage.setExams(newExams);
          }}
          onLogout={handleLogout}
        />
      </div>
    );
  }


  // student
  return (
    <div className="App">
      <Header
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        onLogout={handleLogout}
      />
      {currentPage === 'profile-setup' && (
        <ProfileSetup
          user={currentUser}
          onComplete={(updatedUser) => {
            setCurrentUser(updatedUser);
            setCurrentPage('home');
          }}
        />
      )}
      {currentPage === 'home' && (
        <HomePage exams={exams} user={currentUser} />
      )}
      {currentPage === 'my-schedule' && (
        <MySchedulePage exams={exams} user={currentUser} />
      )}
      {currentPage === 'profile' && (
        <ProfilePage
          user={currentUser}
          onUpdate={(updatedUser) => setCurrentUser(updatedUser)}
        />
      )}
      {currentPage === '404' && <NotFoundPage />}
    </div>
  );
}

export default App;
