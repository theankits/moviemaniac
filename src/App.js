import React, { useState } from "react";
import "./App.css";
import { 
  FaGraduationCap, FaCogs, FaUserGraduate, FaCalculator, FaFlask, FaLandmark, FaLanguage, 
  FaCheckCircle, FaSpinner, FaBookOpen, FaTasks, FaPlayCircle 
} from "react-icons/fa";

function App() {
  const [notification, setNotification] = useState({ show: false, message: "", type: "success" });
  const [modules, setModules] = useState([
    {
      id: "addition",
      title: "Addition Basics",
      iconClass: "addition-icon",
      description: "Master the fundamentals of addition with interactive infographics and visual examples.",
      progress: 100,
      lessons: 5,
      status: "complete"
    },
    {
      id: "multiplication",
      title: "Multiplication",
      iconClass: "multiplication-icon",
      description: "Multiplication is repeated addition. Discover patterns and practice with engaging exercises.",
      progress: 100,
      lessons: 8,
      status: "complete"
    },
    {
      id: "algebra",
      title: "Algebra Intro",
      iconClass: "algebra-icon",
      description: "Solve equations like x+2=5 and discover the power of algebraic thinking.",
      progress: 60,
      lessons: 5,
      status: "in-progress"
    }
  ]);
  const [activeSubject, setActiveSubject] = useState("math");

  // Notification function
  const showNotification = (message, type = "success") => {
    setNotification({ show: true, message, type });
    setTimeout(() => setNotification({ show: false, message: "", type }), 3000);
  };

  // Subject switch
  const switchSubject = (subject) => {
    setActiveSubject(subject);
    showNotification(`Switched to ${subject} subject`, "info");
  };

  // Quiz handler
  const startQuiz = (moduleId) => {
    const module = modules.find(m => m.id === moduleId);
    if (module.status !== "complete") {
      showNotification("Complete the module first to unlock the quiz!", "info");
      return;
    }
    showNotification(`Starting ${module.title} quiz! Good luck! 🎯`);
  };

  // Review handler
  const reviewModule = (moduleId) => {
    const module = modules.find(m => m.id === moduleId);
    showNotification(`Opening ${module.title} review materials 📖`);
  };

  // Continue handler
  const continueModule = (moduleId) => {
    setModules(prevModules => prevModules.map(m => {
      if (m.id === moduleId) {
        const newProgress = Math.min(m.progress + 20, 100);
        const newStatus = newProgress === 100 ? "complete" : m.status;
        if (newProgress === 100) showNotification(`Module ${m.title} completed! Quiz unlocked!`);
        return { ...m, progress: newProgress, status: newStatus };
      }
      return m;
    }));
  };

  return (
    <div className="App">
      {/* Floating Shapes */}
      <div className="floating-elements">
        <div className="floating-shape"></div>
        <div className="floating-shape"></div>
        <div className="floating-shape"></div>
      </div>

      {/* Notification */}
      {notification.show && (
        <div className={`notification ${notification.type} show`}>
          <span>{notification.message}</span>
        </div>
      )}

      <div className="container">
        {/* Header */}
        <div className="header">
          <h1 className="app-title"><FaGraduationCap /> Adaptive Learning App</h1>

          <div className="nav-controls">
            <div className="nav-item">
              <label><FaCogs /> Learning Mode:</label>
              <select onChange={(e) => showNotification(`Switched to ${e.target.value} mode`, "info")}>
                <option value="dashboard">Dashboard</option>
                <option value="practice">Practice</option>
                <option value="assessment">Assessment</option>
              </select>
            </div>
            <div className="nav-item">
              <label><FaUserGraduate /> Learning Style:</label>
              <select onChange={(e) => showNotification(`Learning style changed to: ${e.target.value}`, "info")}>
                <option value="visual">Visual</option>
                <option value="auditory">Auditory</option>
                <option value="kinesthetic">Kinesthetic</option>
                <option value="reading">Reading/Writing</option>
              </select>
            </div>
          </div>

          <div className="subject-nav">
            {["math", "science", "history", "language"].map(sub => (
              <button 
                key={sub} 
                className={`subject-btn ${activeSubject===sub ? "active" : ""}`} 
                onClick={() => switchSubject(sub)}
              >
                {sub==="math" && <FaCalculator />} 
                {sub==="science" && <FaFlask />} 
                {sub==="history" && <FaLandmark />} 
                {sub==="language" && <FaLanguage />}
                {sub.charAt(0).toUpperCase() + sub.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {/* Stats */}
        <div className="stats-overview">
          <div className="stat-item">
            <div className="stat-number">3</div>
            <div className="stat-label">Modules Completed</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">85%</div>
            <div className="stat-label">Average Score</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">12</div>
            <div className="stat-label">Study Streak</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">45m</div>
            <div className="stat-label">Time Today</div>
          </div>
        </div>

        {/* Modules */}
        <div className="learning-modules">
          {modules.map(module => (
            <div key={module.id} className="module-card">
              <div className={`status-indicator ${module.status==="complete" ? "status-complete" : "status-progress"}`}>
                {module.status==="complete" ? <FaCheckCircle /> : <FaSpinner />} {module.status==="complete" ? "Complete" : "In Progress"}
              </div>
              <h2 className="module-title">
                <div className={`module-icon ${module.iconClass}`}>
                  {module.iconClass==="addition-icon" && "+"}
                  {module.iconClass==="multiplication-icon" && "×"}
                  {module.iconClass==="algebra-icon" && "x²"}
                </div>
                {module.title}
              </h2>
              <p className="module-description">{module.description}</p>
              <div className="progress-section">
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: module.progress + "%" }}></div>
                </div>
                <div className="progress-text">
                  <span>Progress: {module.progress}%</span>
                  <span>{module.progress/20}/{module.lessons} lessons</span>
                </div>
              </div>
              <div className="action-buttons">
                {module.status==="complete" ? (
                  <button className="action-btn quiz-btn" onClick={()=>startQuiz(module.id)}>
                    <FaTasks /> Take Quiz
                  </button>
                ) : (
                  <>
                    <button className="action-btn complete-btn" onClick={()=>continueModule(module.id)}>
                      <FaPlayCircle /> Continue
                    </button>
                    <button className="action-btn quiz-btn" disabled>
                      <FaTasks /> Quiz (Locked)
                    </button>
                  </>
                )}
                <button className="action-btn complete-btn" onClick={()=>reviewModule(module.id)}>
                  <FaBookOpen /> Review
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;
