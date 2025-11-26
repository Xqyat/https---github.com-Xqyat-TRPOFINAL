import React, { useState, useEffect } from 'react';
import { AuthPage } from './components/Auth/AuthPage';
import { Header } from './components/Header/Header';
import { HomePage } from './pages/Home/HomePage';
import { MySchedulePage } from './pages/Schedule/MySchedulePage';
import { ProfilePage } from './pages/Profile/ProfilePage';
import { ProfileSetup } from './pages/Profile/ProfileSetup';
import { NotFoundPage } from './components/NotFound/NotFoundPage';
import { storage } from './utils/storage';
import { initialExams } from './data/initialExams';
// --- Два новых компонента: ---
import { AdminExamTable } from './components/Admin/AdminExamTable'; 
import { TeacherMainPage } from './components/Teacher/TeacherMainPage'; 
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

  // Выбираем страницу по роли!
  let rolePage;
  if (!currentUser) {
    rolePage = (
      <AuthPage 
        onLogin={(user) => {
          setCurrentUser(user);
          setCurrentPage(
            user.role === 'student' ? 'profile-setup' : 'home'
          );
        }}
      />
    );
  } else if (currentUser.role === 'admin') {
    rolePage = (
      <AdminExamTable exams={exams} setExams={newExams => {
        setExams(newExams);
        storage.setExams(newExams);
      }} 
      onLogout={handleLogout}/>
    );
  } else if (currentUser.role === 'teacher') {
    rolePage = (
      <TeacherMainPage 
        exams={exams} 
        teacherName={currentUser.login} 
        setExams={newExams => {
          setExams(newExams);
          storage.setExams(newExams);
        }} 
      />
    );
  } else {
    // student (как и было ранее)
    rolePage = (
      <>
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
      </>
    );
  }

  return <div className="App">{rolePage}</div>;
}

export default App;
