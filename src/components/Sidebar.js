const Sidebar = ({ activeMenu, setActiveMenu, user, logout }) => {
  const menuItems = [
    { id: "dashboard", icon: "fas fa-home", label: "Dashboard" },
    { id: "profile", icon: "fas fa-user", label: "Profile" },
    { id: "university", icon: "fas fa-university", label: "University" },
    { id: "experience", icon: "fas fa-briefcase", label: "Experience" },
  ];

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <div className="sidebar-logo">
          <i className="fas fa-graduation-cap"></i>
          <h2>N.SADID</h2>
        </div>
        
        <div className="user-info-sidebar">
          <img 
            src="/photo_2025-11-06_15-21-34.jpg" 
            alt="User" 
            className="user-avatar"
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = "https://i.pravatar.cc/150?img=68";
            }}
          />
          <div className="user-details">
            <h4>Nasar Ahmad Sadid</h4>
            <p>D43037</p>
          </div>
        </div>
      </div>

      <ul className="sidebar-menu">
        {menuItems.map((item) => (
          <li key={item.id} className={activeMenu === item.id ? "active" : ""}>
            <a href="#" onClick={(e) => { e.preventDefault(); setActiveMenu(item.id); }}>
              <i className={item.icon}></i>
              <span>{item.label}</span>
            </a>
          </li>
        ))}
        
        <li>
          <a href="#" onClick={(e) => { e.preventDefault(); logout(); }}>
            <i className="fas fa-sign-out-alt"></i>
            <span>Logout</span>
          </a>
        </li>
      </ul>
    </aside>
  );
};

export default Sidebar;