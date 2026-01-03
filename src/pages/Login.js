import { useState } from "react";

const Login = ({ setUser }) => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();
    setLoading(true);
    
    setTimeout(() => {
      const userData = {
        name: "Nasar Ahmad Sadid",
        email: "sadidnasarahmad20@gmail.com",
        username: username,
        studentId: "D43037",
        department: "Database",
        semester: "4th Semester",
        year: "2026",
        faculty: "Computer Science",
        university: "Herat University",
        avatar: "https://i.pravatar.cc/150?img=68"
      };
      
      localStorage.setItem("studentUser", JSON.stringify(userData));
      setUser(userData);
      setLoading(false);
    }, 1000);
  };

  return (
    <div className="login-page">
      <div className="login-container">
        <div className="login-brand">
          <div className="login-brand-logo">
            <i className="fas fa-graduation-cap"></i>
          </div>
          
          <h1>Student Dashboard</h1>
          <p>
            Welcome to your personalized student portal. 
            Access your courses, grades, and academic resources in one place.
          </p>
        
        </div>

        <div className="login-form">
          <h2>Welcome Back</h2>
          <p className="subtitle">Please enter your credentials to access your dashboard</p>
          
          <form onSubmit={handleLogin}>
            <div className="input-group">
              <label htmlFor="username">
                <i className="fas fa-user"></i>
                Username
              </label>
              <div className="input-with-icon">
                <input
                  type="text"
                  id="username"
                  placeholder="Enter your username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required
                />
                <i className="fas fa-user"></i>
              </div>
            </div>

            <div className="input-group">
              <label htmlFor="password">
                <i className="fas fa-lock"></i>
                Password
              </label>
              <div className="input-with-icon">
                <input
                  type="password"
                  id="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                <i className="fas fa-lock"></i>
              </div>
            </div>

            <button 
              type="submit" 
              className="login-button"
              disabled={loading}
            >
              {loading ? (
                <>
                  <i className="fas fa-spinner fa-spin"></i>
                  Signing In...
                </>
              ) : (
                <>
                  <i className="fas fa-sign-in-alt"></i>
                  Sign In
                </>
              )}
            </button>
          </form>

          

          <div className="security-note">
            <p>
              <i className="fas fa-shield-alt"></i>
              Your data is securely encrypted and protected
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;