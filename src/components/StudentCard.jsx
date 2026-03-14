import React, { useState, useEffect } from 'react';
import './StudentCard.css';

const StudentCard = () => {
  const [isFlipped, setIsFlipped] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  // Student Data
  const student = {
    name: "Vernalyn Cenardo",
    id: "2008-23",
    subjects: ["It Elective 3", "Panitikan", "CAPSTONE", "SYSTEMS INTEGRATION AND ARCHITECTURE", "QUANTITATIVE METHODS"]
  };

  useEffect(() => {
    // Simulate a loading delay for aesthetic entrance
    const timer = setTimeout(() => {
      setIsLoaded(true);
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  const handleFlip = () => {
    setIsFlipped(!isFlipped);
  };

  return (
    <div className={`student-card-container ${isLoaded ? 'loaded' : ''}`} onClick={handleFlip}>
      <div className={`student-card ${isFlipped ? 'flipped' : ''}`}>

        {/* Front of Card */}
        <div className="card-face card-front">
          <div className="card-header">
            <div className="profile-placeholder">
              <span>{student.name.charAt(0).toUpperCase()}</span>
            </div>
            <h2>{student.name}</h2>
            <p className="student-id">ID: {student.id}</p>
          </div>
          <div className="card-body">
            <p className="instruction">Tap</p>
          </div>
          <div className="card-footer">
            <span className="badge">Active Student</span>
          </div>
        </div>

        {/* Back of Card */}
        <div className="card-face card-back">
          <div className="card-header-back">
            <h3>Enrolled Subjects</h3>
          </div>
          <ul className="subjects-list">
            {student.subjects.map((subject, index) => (
              <li key={index} style={{ animationDelay: `${0.3 + index * 0.1}s` }}>
                <span className="bullet"></span> {subject}
              </li>
            ))}
          </ul>
          <div className="card-footer-back">
            <p className="instruction">Tap to go back</p>
          </div>
        </div>

      </div>
    </div>
  );
};

export default StudentCard;
