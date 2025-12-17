import React from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { GymProvider } from './context/GymContext';
import { Layout } from './components/Layout';
import { Dashboard } from './pages/Dashboard';
import { Members } from './pages/Members';

const App: React.FC = () => {
  return (
    <GymProvider>
      <HashRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/members" element={<Members titleKey="allMembers" />} />
            <Route path="/men" element={<Members titleKey="menSection" genderFilter="Male" />} />
            <Route path="/women" element={<Members titleKey="womenSection" genderFilter="Female" />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Layout>
      </HashRouter>
    </GymProvider>
  );
};

export default App;
