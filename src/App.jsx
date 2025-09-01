import React, { Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import './App.css';

// Lazy load pages for better performance
const StudentHome = React.lazy(() => import('./pages/StudentHome'));
const StudentRecent = React.lazy(() => import('./pages/StudentRecent'));

// Loading fallback component
const PageLoader = () => (
  <div className="flex items-center justify-center min-h-screen">
    <div className="animate-spin rounded-full h-12 w-12 border-4 border-red-600 border-t-transparent"></div>
  </div>
);

function App() {
  return (
    <Router>
      <MainLayout>
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route path="/" element={<Navigate to="/student/home" replace />} />
            <Route path="/student/home" element={<StudentHome />} />
            <Route path="/student/recent" element={<StudentRecent />} />
          </Routes>
        </Suspense>
      </MainLayout>
    </Router>
  );
}

export default App;
