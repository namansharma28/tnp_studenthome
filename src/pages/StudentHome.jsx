import React from 'react';
import { useNavigate } from 'react-router-dom';
import WelcomeSection from '../components/StudentHome/WelcomeSection';
import PerformanceAnalytics from '../components/StudentHome/PerformanceAnalytics';
import RecentActivities from '../components/StudentHome/RecentActivities';
import PracticeSessions from '../components/StudentHome/PracticeSessions';
import PlacementOpportunities from '../components/StudentHome/PlacementOpportunities';
import LatestCertificates from '../components/StudentHome/LatestCertificates';

const DashboardCard = ({ onClick, children }) => (
  <div 
    onClick={onClick}
    className="w-full cursor-pointer transform transition-all duration-300 hover:scale-[1.02] hover:shadow-lg"
  >
    {children}
  </div>
);

function StudentHome() {
  const navigate = useNavigate();

  return (
    <main className="space-y-6 animate-fadeIn justify-self-center">
      <section>
        <WelcomeSection />
      </section>
      
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <DashboardCard onClick={() => navigate('/student/performance')}>
          <PerformanceAnalytics />
        </DashboardCard>
        <DashboardCard onClick={() => navigate('/student/recent')}>
          <RecentActivities />
        </DashboardCard>
      </section>
      
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <DashboardCard onClick={() => navigate('/student/practice')}>
          <PracticeSessions />
        </DashboardCard>
        <DashboardCard onClick={() => navigate('/student/jobs')}>
          <PlacementOpportunities />
        </DashboardCard>
        <DashboardCard onClick={() => navigate('/student/certificates')}>
          <LatestCertificates />
        </DashboardCard>
      </section>
    </main>
  );
}

export default StudentHome;
