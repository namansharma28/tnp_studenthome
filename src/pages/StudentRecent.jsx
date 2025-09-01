import React from 'react';
import OverallScore from '../components/StudentRecent/OverallScore';
import ImprovementAreas from '../components/StudentRecent/ImprovementAreas';
import PracticeHours from '../components/StudentRecent/PracticeHours';
import LearningProgress from '../components/StudentRecent/LearningProgress';
import Leaderboard from '../components/StudentRecent/Leaderboard';
import Notifications from '../components/StudentRecent/Notifications';
import ActionButtons from '../components/StudentRecent/ActionButtons';

const StudentRecent = () => {
  return (
    <div className="p-6 space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <OverallScore />
        <ImprovementAreas />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <PracticeHours />
        <LearningProgress />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Leaderboard />
        <Notifications />
      </div>

      <ActionButtons />
    </div>
  );
};

export default StudentRecent;