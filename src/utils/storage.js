export const storage = {
  getUser: () => JSON.parse(localStorage.getItem('currentUser')),

  setUser: (user) => localStorage.setItem('currentUser', JSON.stringify(user)),

  removeUser: () => localStorage.removeItem('currentUser'),

  getUsers: () => JSON.parse(localStorage.getItem('users') || '[]'),

  addUser: (user) => {
    const users = storage.getUsers();
    users.push(user);
    localStorage.setItem('users', JSON.stringify(users));
  },

  updateUser: (updatedUser) => {
    const users = storage.getUsers();
    const index = users.findIndex((u) => u.login === updatedUser.login);
    if (index !== -1) {
      users[index] = updatedUser;
      localStorage.setItem('users', JSON.stringify(users));
      storage.setUser(updatedUser);
    }
  },

  getExams: () => JSON.parse(localStorage.getItem('exams') || '[]'),

  setExams: (exams) => localStorage.setItem('exams', JSON.stringify(exams)),
};
