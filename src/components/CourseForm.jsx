import React, { useState } from 'react';

export default function CourseForm({ onAddCourse }) {
  const [formData, setFormData] = useState({ code: '', title: '', credits: 3 });
  const [showSuccess, setShowSuccess] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault(); 
    if (!formData.code || !formData.title) return;
    
    const newCourse = {
      id: Date.now(), 
      code: formData.code.toUpperCase(),
      title: formData.title,
      credits: Number(formData.credits),
      status: 'Available'
    };

    onAddCourse(newCourse);
    
    setFormData({ code: '', title: '', credits: 3 });
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  return (
    <div className="form-container">
      <h2 className="page-header">Add New Course</h2>
      {showSuccess && <div className="alert-success">Course successfully added to curriculum!</div>}
      
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Course Code (e.g., CSC-251)</label>
          <input 
            type="text" name="code" className="form-control" 
            value={formData.code} onChange={handleChange} required 
            placeholder="CSC-..."
          />
        </div>
        <div className="form-group">
          <label>Course Title</label>
          <input 
            type="text" name="title" className="form-control" 
            value={formData.title} onChange={handleChange} required 
            placeholder="Web Technologies..."
          />
        </div>
        <div className="form-group">
          <label>Credit Hours</label>
          <select 
            name="credits" className="form-control" 
            value={formData.credits} onChange={handleChange}
          >
            <option value="1">1 Credit</option>
            <option value="2">2 Credits</option>
            <option value="3">3 Credits</option>
            <option value="4">4 Credits</option>
          </select>
        </div>
        <button type="submit" className="btn btn-submit">Save Course</button>
      </form>
    </div>
  );
}