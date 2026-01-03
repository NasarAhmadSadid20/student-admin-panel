import { useState, useEffect } from 'react';
import Login from './pages/Login';
import DashboardHome from './pages/DashboardHome';
import ProfilePage from './pages/ProfilePage';
import UniversityPage from './pages/UniversityPage';
import ExperiencePage from './pages/ExperiencePage';
import Sidebar from './components/Sidebar';

function App() {
  const [user, setUser] = useState(null);
  const [darkMode, setDarkMode] = useState(false);
  const [currentPage, setCurrentPage] = useState("dashboard");

  useEffect(() => {
    const savedUser = localStorage.getItem("studentUser");
    const savedDarkMode = localStorage.getItem("darkMode");
    
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    
    if (savedDarkMode === "true") {
      setDarkMode(true);
      document.body.classList.add("dark-mode");
    }
  }, []);

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem("studentUser");
  };

  const toggleDarkMode = () => {
    const newDarkMode = !darkMode;
    setDarkMode(newDarkMode);
    localStorage.setItem("darkMode", newDarkMode);
    
    if (newDarkMode) {
      document.body.classList.add("dark-mode");
    } else {
      document.body.classList.remove("dark-mode");
    }
  };

  const renderPage = () => {
    switch(currentPage) {
      case "dashboard":
        return <DashboardHome user={user} />;
      case "profile":
        return <ProfilePage user={user} />;
      case "university":
        return <UniversityPage />;
      case "experience":
        return <ExperiencePage />;
      case "settings":
      default:
        return <DashboardHome user={user} />;
    }
  };

  return user ? (
    <div className={`app-container ${darkMode ? "dark-mode" : ""}`}>
      <Sidebar 
        activeMenu={currentPage}
        setActiveMenu={setCurrentPage}
        user={user}
        logout={handleLogout}
        darkMode={darkMode}
        toggleDarkMode={toggleDarkMode}
      />
      {renderPage()}
    </div>
  ) : (
    <Login setUser={setUser} />
  );
}

export default App;