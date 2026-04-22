import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import CourseCard from './components/CourseCard';
import CourseForm from './components/CourseForm';
import './App.css'; 

export default function App() {
  const [currentView, setCurrentView] = useState('dashboard'); 
  const [courses, setCourses] = useState([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const savedCourses = localStorage.getItem('uiit-courses');
    if (savedCourses) {
      setCourses(JSON.parse(savedCourses));
    } else {
      setCourses([
        { id: 1, code: 'CSC-251', title: 'Web Technologies', credits: 4, status: 'Available' },
        { id: 2, code: 'SWE-401', title: 'Software Engineering', credits: 3, status: 'Enrolled' },
        { id: 3, code: 'CS-301', title: 'Data Structures', credits: 4, status: 'Available' }
      ]);
    }
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem('uiit-courses', JSON.stringify(courses));
    }
  }, [courses, isLoaded]);

  const handleEnroll = (id) => {
    setCourses(prev => prev.map(course => 
      course.id === id ? { ...course, status: 'Enrolled' } : course
    ));
  };

  const handleDelete = (id) => {
    if(window.confirm("Are you sure you want to delete this course?")) {
      setCourses(prev => prev.filter(course => course.id !== id));
    }
  };

  const handleAddCourse = (newCourse) => {
    setCourses(prev => [...prev, newCourse]);
  };

  const renderView = () => {
    switch(currentView) {
      case 'add':
        return <CourseForm onAddCourse={handleAddCourse} />;
      case 'dashboard':
      default:
        return (
          <>
            <h2 className="page-header">Available Curriculum (Spring 2026)</h2>
            
            {courses.length === 0 ? (
              <div className="empty-state">
                <p>No courses available in the system right now.</p>
                <button className="btn btn-submit" style={{width: 'auto', marginTop: '1rem'}} onClick={() => setCurrentView('add')}>
                  Add your first course
                </button>
              </div>
            ) : (
              <div className="course-grid">
                {courses.map((course) => (
                  <CourseCard 
                    key={course.id} 
                    course={course} 
                    onEnroll={handleEnroll}
                    onDelete={handleDelete}
                  />
                ))}
              </div>
            )}
          </>
        );
    }
  };

  return (
    <div className="app-container">
      <Navbar currentView={currentView} setCurrentView={setCurrentView} />

      <main className="main-content">
        {renderView()}
      </main>

      <footer className="footer">
        <p>&copy; 2026 PMAS AAUR - University Institute of Information Technology | CSC-251 Assignment</p>
      </footer>
    </div>
  );
}





