import Header from "../components/Header";

const DashboardHome = ({ user }) => {
  const latestSemester = {
    name: "Third Semester",
    percentage: "64.76%",
    subjects: [
      { name: "Algorithm", credit: 4, score: 66 },
      { name: "Operating System", credit: 4, score: 55 },
      { name: "Database", credit: 4, score: 58 },
      { name: "Math 3", credit: 3, score: 56 },
      { name: "Nezam Akhlagi", credit: 2, score: 74 },
      { name: "Nezam Ejtenae", credit: 2, score: 91 },
      { name: "English", credit: 2, score: 73 }
    ]
  };

  const completedCourses = 4;
  const completedProjects = 3;
  const currentSemester = "4th";
  const learningCourse = "React";

  const getGradeColor = (score) => {
    if (score >= 90) return "#20a025ff";
    if (score >= 80) return "#26b83aff";
    if (score >= 70) return "#70d35fff";
    if (score >= 60) return "#e2a54aff";
    if (score >= 50) return "#FF9800";
    return "#F44336";
  };

  const getGradeLabel = (score) => {
    if (score >= 90) return "A";
    if (score >= 80) return "B";
    if (score >= 70) return "C";
    if (score >= 60) return "D";
    if (score >= 50) return "E";
    return "F";
  };

  return (
    <div className="main-content">
      <Header 
        title="Dashboard Home" 
        subtitle="Welcome to your student dashboard"
      />
      
      <div className="dashboard-content">
        <div className="welcome-banner">
          <div className="welcome-text">
            <h2>Welcome back, {user?.name || "Nasar Ahmad Sadid"}!</h2>
            <p>Here's your academic progress overview</p>
          </div>
          <div className="welcome-stats">
            <div className="stat-badge">
              <span className="stat-value">{latestSemester.percentage}</span>
              <span className="stat-label">Latest Semester</span>
            </div>
          </div>
        </div>

        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon" style={{ background: "rgba(102, 126, 234, 0.1)" }}>
              <i className="fas fa-book"></i>
            </div>
            <div className="stat-info">
              <h3>{completedCourses}</h3>
              <p>Courses Completed</p>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon" style={{ background: "rgba(76, 175, 80, 0.1)" }}>
              <i className="fas fa-project-diagram"></i>
            </div>
            <div className="stat-info">
              <h3>{completedProjects}</h3>
              <p>Projects Done</p>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon" style={{ background: "rgba(255, 152, 0, 0.1)" }}>
              <i className="fas fa-graduation-cap"></i>
            </div>
            <div className="stat-info">
              <h3>{currentSemester}</h3>
              <p>Current Semester</p>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon" style={{ background: "rgba(156, 39, 176, 0.1)" }}>
              <i className="fas fa-percentage"></i>
            </div>
            <div className="stat-info">
              <h3>{latestSemester.percentage}</h3>
              <p>3rd Semester Avg</p>
            </div>
          </div>
        </div>

        {/* دو کارت کنار هم */}
        <div className="two-column-grid">
          {/* کارت سمت چپ: Latest Semester */}
          <div className="card half-card">
            <div className="card-header">
              <h3><i className="fas fa-calendar-alt"></i> Latest Semester ({latestSemester.name})</h3>
              <span className="percentage-badge">{latestSemester.percentage}</span>
            </div>
            
            <div className="semester-progress">
              <div className="progress-bar">
                <div className="progress" style={{ width: latestSemester.percentage }}></div>
              </div>
              <div className="progress-labels">
                <span>0%</span>
                <span>{latestSemester.percentage}</span>
                <span>100%</span>
              </div>
            </div>
            
            <div className="subjects-list compact">
              <h4>Subjects & Scores:</h4>
              {latestSemester.subjects.map((subject, index) => {
                const gradeColor = getGradeColor(subject.score);
                const gradeLabel = getGradeLabel(subject.score);
                
                return (
                  <div key={index} className="subject-item compact">
                    <div className="subject-info">
                      <span className="subject-name">{subject.name}</span>
                      <span className="subject-credit">{subject.credit} credits</span>
                    </div>
                    <div className="subject-score">
                      <div className="score-info">
                        <span 
                          className="score-value" 
                          style={{ color: gradeColor, fontWeight: '600' }}
                        >
                          {subject.score}
                        </span>
                        <span 
                          className="grade-label"
                          style={{ 
                            backgroundColor: `${gradeColor}20`,
                            color: gradeColor,
                            padding: '2px 6px',
                            borderRadius: '8px',
                            fontSize: '10px',
                            fontWeight: '500',
                            marginLeft: '5px'
                          }}
                        >
                          {gradeLabel}
                        </span>
                      </div>
                      <div className="score-bar small">
                        <div 
                          className="score-fill" 
                          style={{ 
                            width: `${subject.score}%`,
                            background: gradeColor
                          }}
                        ></div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* کارت سمت راست: Current Learning */}
          <div className="card half-card">
            <div className="card-header">
              <h3><i className="fas fa-laptop-code"></i> Current Learning Status</h3>
            </div>
            
            <div className="current-learning">
              <div className="learning-current">
                <div className="learning-header">
                  <h4><i className="fas fa-book-reader"></i> Currently Learning:</h4>
                </div>
                <div className="current-course-display">
                  <div className="course-main-tag learning">
                    <i className="fab fa-react"></i>
                    <div>
                      <h5>React.js</h5>
                      <p>Frontend JavaScript Library</p>
                    </div>
                  </div>
                  
                  <div className="progress-section">
                    <div className="progress-header">
                      <span>Progress</span>
                      <span>65%</span>
                    </div>
                    <div className="progress-bar">
                      <div className="progress" style={{ width: "65%" }}></div>
                    </div>
                    <div className="progress-details">
                      <span><i className="fas fa-clock"></i> Estimated completion: 2 weeks</span>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="completed-section">
                <div className="completed-header">
                  <h4><i className="fas fa-check-circle"></i> Completed Courses:</h4>
                </div>
                <div className="courses-grid">
                  <div className="completed-course">
                    <div className="course-icon" style={{ background: "rgba(255, 87, 34, 0.1)" }}>
                      <i className="fab fa-html5" style={{ color: "#FF5722" }}></i>
                    </div>
                    <span>HTML5</span>
                  </div>
                  <div className="completed-course">
                    <div className="course-icon" style={{ background: "rgba(33, 150, 243, 0.1)" }}>
                      <i className="fab fa-css3-alt" style={{ color: "#2196F3" }}></i>
                    </div>
                    <span>CSS3</span>
                  </div>
                  <div className="completed-course">
                    <div className="course-icon" style={{ background: "rgba(255, 193, 7, 0.1)" }}>
                      <i className="fab fa-js-square" style={{ color: "#FFC107" }}></i>
                    </div>
                    <span>JavaScript</span>
                  </div>
                  <div className="completed-course">
                    <div className="course-icon" style={{ background: "rgba(121, 85, 72, 0.1)" }}>
                      <i className="fab fa-bootstrap" style={{ color: "#795548" }}></i>
                    </div>
                    <span>Bootstrap</span>
                  </div>
                </div>
                
                <div className="upcoming-courses">
                  <h5><i className="fas fa-forward"></i> Upcoming:</h5>
                  <div className="upcoming-tags">
                    <span className="upcoming-tag">Tailwind CSS</span>
                    <span className="upcoming-tag">Node.js</span>
                    <span className="upcoming-tag">MongoDB</span>
                    <span className="upcoming-tag">Express</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardHome;