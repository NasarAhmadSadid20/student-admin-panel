import { useState, useEffect } from 'react';

const Header = ({ title, subtitle }) => {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [showNotifications, setShowNotifications] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime12Hour = (date) => {
    let hours = date.getHours();
    const minutes = date.getMinutes().toString().padStart(2, '0');
    const seconds = date.getSeconds().toString().padStart(2, '0');
    const ampm = hours >= 12 ? 'PM' : 'AM';
    
    hours = hours % 12;
    hours = hours ? hours : 12;
    hours = hours.toString().padStart(2, '0');
    
    return `${hours}:${minutes}:${seconds} ${ampm}`;
  };

  const formatDate = (date) => {
    const options = { 
      weekday: 'short', 
      month: 'short', 
      day: 'numeric' 
    };
    return date.toLocaleDateString('en-US', options);
  };

  const notifications = [
    { id: 1, text: "New assignment posted for Database course", time: "10 min ago", unread: true },
    { id: 2, text: "Your grade for Algorithm has been updated", time: "1 hour ago", unread: true },
    { id: 3, text: "Semester schedule updated for next week", time: "2 hours ago", unread: false },
    { id: 4, text: "New message from Computer Science Department", time: "1 day ago", unread: false }
  ];

  const unreadCount = notifications.filter(n => n.unread).length;

  return (
    <header className="dashboard-header">
      <div className="header-left">
        <h1>{title}</h1>
        <p>{subtitle}</p>
      </div>
      
      <div className="header-right">
        {/* همه در یک خط */}
        <div className="header-items-inline">
          {/* ساعت */}
          <div className="header-item">
            <i className="fas fa-clock"></i>
            <span>{formatTime12Hour(currentTime)}</span>
          </div>
          
          {/* تاریخ */}
          <div className="header-item">
            <i className="fas fa-calendar-alt"></i>
            <span>{formatDate(currentTime)}</span>
          </div>
          
         
          
          {/* کاربر */}
          <div className="header-item user-profile-inline">
            <img 
              src="/photo_2025-11-06_15-21-34.jpg" 
              alt="Profile" 
              className="user-avatar-inline"
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = "https://i.pravatar.cc/150?img=68";
              }}
            />
            <div className="user-info-inline">
              <span className="user-name-inline">Nasar Ahmad</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;