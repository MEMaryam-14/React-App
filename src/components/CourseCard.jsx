import React from 'react';

export default function CourseCard({ course, onEnroll, onDelete }) {
  const isEnrolled = course.status === 'Enrolled';
  
  return (
    <div className={`course-card ${isEnrolled ? 'enrolled' : ''}`}>
      <div className="course-header">
        <span className="course-code">{course.code}</span>
        <span className="course-credits">{course.credits} Cr</span>
      </div>
      <h4 className="course-title">{course.title}</h4>
      <div className="card-actions">
        <button
          className="btn btn-enroll"
          onClick={() => onEnroll(course.id)}
          disabled={isEnrolled}
        >
          {isEnrolled ? 'Enrolled ✔' : 'Enroll Now'}
        </button>
        <button 
          className="btn btn-delete"
          onClick={() => onDelete(course.id)}
          title="Delete Course"
        >
          ✖
        </button>
      </div>
    </div>
  );
}