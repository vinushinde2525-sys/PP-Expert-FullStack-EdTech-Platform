import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { coursesData } from '../data/courses';
import { useApp } from '../context/AppContext';
import CertificateComponent from '../components/gamification/CertificateComponent';

export default function Certificate() {
  const { courseId } = useParams();
  const { user } = useApp();
  const course = coursesData.find(c => c.id === courseId);

  if (!course) {
    return (
      <div className="text-center py-20 page-enter">
        <p className="text-surface-400 mb-4">Course not found.</p>
        <Link to="/courses" className="btn-primary">Back to Courses</Link>
      </div>
    );
  }

  const completedDate = new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });

  return (
    <div className="page-enter max-w-3xl mx-auto space-y-6">
      <div className="text-center">
        <h1 className="section-title mb-2">Your Certificate</h1>
        <p className="text-surface-400 text-sm">Congratulations on completing {course.name}!</p>
      </div>

      <CertificateComponent course={course} user={user} completedDate={completedDate} />

      <div className="text-center">
        <Link to="/dashboard" className="btn-ghost text-sm">← Back to Dashboard</Link>
      </div>
    </div>
  );
}
