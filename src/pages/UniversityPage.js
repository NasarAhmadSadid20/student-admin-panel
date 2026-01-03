  import Header from "../components/Header";
  import { useState } from "react";

  const UniversityPage = () => {
    const [semesters, setSemesters] = useState([
      {
        id: 1,
        name: "First Semester",
        percentage: "63.25%",
        subjects: [
          { id: 1, name: "Java 1", credit: 5, score: 55 },
          { id: 2, name: "Computer Engineering 1", credit: 5, score: 56 },
          { id: 3, name: "Math 1", credit: 5, score: 65 },
          { id: 4, name: "Nezam Eteqadi", credit: 2, score: 94 },
          { id: 5, name: "Tajwid", credit: 2, score: 59 },
          { id: 6, name: "English", credit: 2, score: 69 }
        ],
        totalCredits: 21
      },
      {
        id: 2,
        name: "Second Semester",
        percentage: "65.71%",
        subjects: [
          { id: 1, name: "Java 2", credit: 5, score: 64 },
          { id: 2, name: "Computer Engineering 2", credit: 5, score: 55 },
          { id: 3, name: "Math 2", credit: 5, score: 59 },
          { id: 4, name: "Nezam Ebadat", credit: 2, score: 96 },
          { id: 5, name: "Sirat u-Nabi", credit: 2, score: 76 },
          { id: 6, name: "English", credit: 2, score: 73 }
        ],
        totalCredits: 21
      },
      {
        id: 3,
        name: "Third Semester",
        percentage: "64.71%",
        subjects: [
          { id: 1, name: "Algorithm", credit: 4, score: 66 },
          { id: 2, name: "Operating System", credit: 4, score: 55 },
          { id: 3, name: "Database", credit: 4, score: 58 },
          { id: 4, name: "Math 3", credit: 3, score: 56 },
          { id: 5, name: "Nezam Akhlagi", credit: 2, score: 74 },
          { id: 6, name: "Nezam Ejtenae", credit: 2, score: 91 },
          { id: 7, name: "English", credit: 2, score: 73 }
        ],
        totalCredits: 21
      }
    ]);

    const [newSubject, setNewSubject] = useState({
      semesterId: 1,
      name: "",
      credit: "",
      score: ""
    });

    const getGradeColor = (score) => {
      if (score >= 90) return "#4CAF50";
      if (score >= 80) return "#8BC34A";
      if (score >= 70) return "#FFC107";
      if (score >= 60) return "#FF9800";
      if (score >= 50) return "#FF9800"; // نارنجی برای 50-59
      return "#F44336"; // قرمز فقط برای زیر 50
    };

    const getGradeStatus = (score) => {
      if (score >= 90) return "A - Excellent";
      if (score >= 80) return "B - Very Good";
      if (score >= 70) return "C - Good";
      if (score >= 60) return "D - Satisfactory";
      if (score >= 50) return "E - Pass";
      return "F - Fail";
    };

    const handleAddSubject = () => {
      if (!newSubject.name || !newSubject.credit || !newSubject.score) return;

      const updatedSemesters = semesters.map(semester => {
        if (semester.id === parseInt(newSubject.semesterId)) {
          return {
            ...semester,
            subjects: [
              ...semester.subjects,
              {
                id: semester.subjects.length + 1,
                name: newSubject.name,
                credit: parseInt(newSubject.credit),
                score: parseInt(newSubject.score)
              }
            ]
          };
        }
        return semester;
      });

      setSemesters(updatedSemesters);
      setNewSubject({
        semesterId: 1,
        name: "",
        credit: "",
        score: ""
      });
    };

    return (
      <div className="main-content">
        <Header 
          title="University Records" 
          subtitle="All semesters with subjects and percentages"
        />
        
        <div className="page-content">
          <div className="card">
            <div className="card-header">
              <h3><i className="fas fa-university"></i> All Semesters</h3>
            </div>
            
            <div className="add-subject-form">
              <h4>Add New Subject</h4>
              <div className="form-grid">
                <div className="form-group">
                  <label>Semester</label>
                  <select 
                    value={newSubject.semesterId}
                    onChange={(e) => setNewSubject({...newSubject, semesterId: e.target.value})}
                  >
                    <option value="1">First Semester</option>
                    <option value="2">Second Semester</option>
                    <option value="3">Third Semester</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Subject Name</label>
                  <input 
                    type="text" 
                    placeholder="Enter subject name"
                    value={newSubject.name}
                    onChange={(e) => setNewSubject({...newSubject, name: e.target.value})}
                  />
                </div>
                <div className="form-group">
                  <label>Credits</label>
                  <input 
                    type="number" 
                    placeholder="Enter credits"
                    value={newSubject.credit}
                    onChange={(e) => setNewSubject({...newSubject, credit: e.target.value})}
                  />
                </div>
                <div className="form-group">
                  <label>Score</label>
                  <input 
                    type="number" 
                    placeholder="Enter score (0-100)"
                    min="0"
                    max="100"
                    value={newSubject.score}
                    onChange={(e) => setNewSubject({...newSubject, score: e.target.value})}
                  />
                </div>
                <div className="form-group">
                  <button className="btn-primary" onClick={handleAddSubject}>
                    <i className="fas fa-plus"></i> Add Subject
                  </button>
                </div>
              </div>
            </div>
            
            <div className="semesters-container">
              {semesters.map((semester) => (
                <div key={semester.id} className="semester-section">
                  <div className="semester-header">
                    <h4>{semester.name}</h4>
                    <div className="semester-stats">
                      <span className="percentage">{semester.percentage}</span>
                      <span className="credits">{semester.totalCredits} Credits</span>
                    </div>
                  </div>
                  
                  <div className="semester-table">
                    <table>
                      <thead>
                        <tr>
                          <th>Subject</th>
                          <th>Credits</th>
                          <th>Score</th>
                          <th>Grade</th>
                          <th>Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        {semester.subjects.map((subject) => {
                          const gradeColor = getGradeColor(subject.score);
                          const gradeStatus = getGradeStatus(subject.score);
                          
                          return (
                            <tr key={subject.id}>
                              <td>{subject.name}</td>
                              <td>{subject.credit}</td>
                              <td>
                                <div className="score-cell">
                                  <span style={{ color: gradeColor, fontWeight: '600' }}>
                                    {subject.score}
                                  </span>
                                  <div className="progress-bar small">
                                    <div 
                                      className="progress" 
                                      style={{ 
                                        width: `${subject.score}%`,
                                        background: gradeColor
                                      }}
                                    ></div>
                                  </div>
                                </div>
                              </td>
                              <td style={{ color: gradeColor, fontWeight: '500' }}>
                                {subject.score >= 90 ? 'A' : 
                                subject.score >= 80 ? 'B' : 
                                subject.score >= 70 ? 'C' : 
                                subject.score >= 60 ? 'D' : 
                                subject.score >= 50 ? 'E' : 'F'}
                              </td>
                              <td>
                                <span 
                                  className="status-badge"
                                  style={{
                                    backgroundColor: `${gradeColor}20`,
                                    color: gradeColor,
                                    padding: '4px 10px',
                                    borderRadius: '12px',
                                    fontSize: '12px',
                                    fontWeight: '500'
                                  }}
                                >
                                  {subject.score >= 50 ? 'Pass' : 'Fail'}
                                </span>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>
              ))}
            </div>
            
            {/* Color Legend */}
            <div className="color-legend">
              <h4>Grade Color Legend:</h4>
              <div className="legend-items">
                <div className="legend-item">
                  <span className="legend-color" style={{ background: "#4CAF50" }}></span>
                  <span>90-100:  (A)</span>
                </div>
                <div className="legend-item">
                  <span className="legend-color" style={{ background: "#8BC34A" }}></span>
                  <span>80-89: (B)</span>
                </div>
                <div className="legend-item">
                  <span className="legend-color" style={{ background: "#9abd0fff" }}></span>
                  <span>70-79:  (C)</span>
                </div>
                <div className="legend-item">
                  <span className="legend-color" style={{ background: "#FF9800" }}></span>
                  <span>50-69:  (D/E) - Orange</span>
                </div>
                <div className="legend-item">
                  <span className="legend-color" style={{ background: "#F44336" }}></span>
                  <span>Below 50:  (F) - Red</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  export default UniversityPage;