import Header from "../components/Header";

const ExperiencePage = () => {
  const workExperience = [
    {
      role: "Frontend Developer",
      company: "Freelance & Personal Projects",
      duration: "2024 - Present",
      responsibilities: [
        "Develop responsive web applications using React.js",
        "Implement UI/UX designs with modern CSS frameworks",
        "Create interactive dashboards and data visualization",
        "Collaborate on educational technology projects"
      ]
    },
    {
      role: "Project Developer",
      company: "Omid Afghanistan Institute",
      duration: "2024 - 2025",
      responsibilities: [
        "Developed Kankor exam registration system",
        "Created admin panel for exam management",
      ]
    }
  ];

  const projects = [
    {
      title: "Kankor Exam Registration System",
      description: "Complete online registration and management system for university entrance exams",
      client: "Omid Afghanistan Higher Education Institute",
      technologies: ["React.js", "Node.js", "MongoDB", "Express"],
      status: "Completed"
    },
    {
      title: "Personal Portfolio Website",
      description: "Professional portfolio showcasing projects, skills, and experience",
      client: "Personal Project",
      technologies: ["React.js", "CSS3", "JavaScript", "GitHub Pages"],
      status: "Completed"
    },
    {
      title: "University Grading System",
      description: "Percentage-based grading system implementation for Herat University",
      client: "Herat University - CS Department",
      technologies: ["JavaScript", "Python", "Excel Automation", "Database"],
      status: "Completed"
    }
  ];

  const skills = [
    { name: "HTML5", level: 95 },
    { name: "CSS3", level: 90 },
    { name: "JavaScript", level: 85 },
    { name: "React", level: 80 },
    { name: "Bootstrap", level: 85 },
    { name: "Tailwind CSS", level: 75 }
  ];

  return (
    <div className="main-content">
      <Header 
        title="Experience & Skills" 
        subtitle="My professional experience and technical skills"
      />
      
      <div className="page-content">
        <div className="experience-grid">
          <div className="card">
            <div className="card-header">
              <h3><i className="fas fa-briefcase"></i> Work Experience</h3>
            </div>
            
            <div className="timeline">
              {workExperience.map((job, index) => (
                <div key={index} className="timeline-item">
                  <div className="timeline-header">
                    <div>
                      <h4>{job.role}</h4>
                      <p className="company">{job.company}</p>
                    </div>
                    <span className="duration">{job.duration}</span>
                  </div>
                  <ul className="responsibilities">
                    {job.responsibilities.map((resp, idx) => (
                      <li key={idx}>{resp}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
          
          <div className="card">
            <div className="card-header">
              <h3><i className="fas fa-project-diagram"></i> Projects</h3>
            </div>
            
            <div className="projects-list">
              {projects.map((project, index) => (
                <div key={index} className="project-card">
                  <div className="project-header">
                    <h4>{project.title}</h4>
                    <span className="status completed">{project.status}</span>
                  </div>
                  <p>{project.description}</p>
                  <div className="project-client">
                    <i className="fas fa-user-tie"></i> {project.client}
                  </div>
                  <div className="technologies">
                    {project.technologies.map((tech, idx) => (
                      <span key={idx} className="tech-tag">{tech}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="card">
            <div className="card-header">
              <h3><i className="fas fa-code"></i> Skills</h3>
            </div>
            
            <div className="skills-list">
              {skills.map((skill, index) => (
                <div key={index} className="skill-item">
                  <div className="skill-info">
                    <span className="skill-name">{skill.name}</span>
                    <span className="skill-level">{skill.level}%</span>
                  </div>
                  <div className="progress-bar">
                    <div className="progress" style={{ width: `${skill.level}%` }}></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExperiencePage;