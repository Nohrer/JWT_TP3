import { useState, useEffect } from 'react';
import api from '../api';
import './CourseList.css';

function CourseList() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchCourses();
  }, []);

  const fetchCourses = async () => {
    try {
      setLoading(true);
      const response = await api.get('/courses');
      setCourses(response.data);
      setError(null);
    } catch (err) {
      setError('Erreur lors du chargement des cours');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="loading">Chargement des cours...</div>;
  }

  if (error) {
    return <div className="error">{error}</div>;
  }

  return (
    <div className="course-list">
      {courses.length === 0 ? (
        <p className="no-courses">Aucun cours disponible</p>
      ) : (
        <div className="courses-grid">
          {courses.map((course) => (
            <div key={course.id} className="course-card">
              <div className="course-header">
                <h3>{course.title}</h3>
                <span className="course-duration">{course.duration}h</span>
              </div>
              <p className="course-description">{course.description}</p>
              <div className="course-footer">
                <span className="course-instructor">👤 {course.instructor}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default CourseList;
