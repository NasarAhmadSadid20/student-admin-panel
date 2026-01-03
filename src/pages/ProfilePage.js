import Header from "../components/Header";

const ProfilePage = ({ user }) => {
  return (
    <div className="main-content">
      <Header 
        title="My Profile" 
        subtitle="Manage your personal information"
      />
      
      <div className="page-content">
        <div className="profile-page-grid">
          <div className="card profile-main-card">
            <div className="profile-header">
              <img 
                src="/photo_2025-11-06_15-21-34.jpg" 
                alt="Profile" 
                className="profile-avatar-large"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = "https://i.pravatar.cc/150?img=68";
                }}
              />
              <div className="profile-info">
                <h3>Nasar Ahmad Sadid</h3>
                <p className="email">sadidnasarahmad20@gmail.com</p>
                <div className="profile-badge">
                  <i className="fas fa-user-graduate"></i>
                  Computer Science Student
                </div>
              </div>
            </div>
            
            <div className="profile-details-grid">
              <div className="detail-group">
                <label>Student ID</label>
                <p>D43037</p>
              </div>
              <div className="detail-group">
                <label>University</label>
                <p>Herat University</p>
              </div>
              <div className="detail-group">
                <label>Faculty</label>
                <p>Computer Science</p>
              </div>
              <div className="detail-group">
                <label>Department</label>
                <p>Database</p>
              </div>
              <div className="detail-group">
                <label>Current Semester</label>
                <p>4th Semester</p>
              </div>
              <div className="detail-group">
                <label>Academic Year</label>
                <p>2026</p>
              </div>
            </div>
            
            <button className="btn-edit-profile">
              <i className="fas fa-edit"></i> Edit Profile
            </button>
          </div>
          
          <div className="card">
            <div className="card-header">
              <h3><i className="fas fa-graduation-cap"></i> Education Details</h3>
            </div>
            
            <div className="education-details">
              <div className="edu-item">
                <i className="fas fa-university"></i>
                <div>
                  <h4>Herat University</h4>
                  <p>Bachelor of Science in Computer Science</p>
                  <span className="edu-date">2024 - 2026</span>
                </div>
              </div>
              
              <div className="progress-section">
                <div className="progress-header">
                  <span>Degree Progress</span>
                  <span>37.5%</span>
                </div>
                <div className="progress-bar">
                  <div className="progress" style={{ width: "45%" }}></div>
                </div>
                <div className="progress-footer">
                  {/* می‌توانید متن اضافه کنید */}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;