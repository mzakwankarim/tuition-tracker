
import React from 'react';
import { HashRouter, Routes, Route, NavLink } from 'react-router-dom';
import { TuitionDataProvider } from './context/TuitionDataContext';
import Dashboard from './pages/Dashboard';
import SessionManager from './pages/SessionManager';
import Settings from './pages/Settings';
import { HomeIcon, ListBulletIcon, Cog6ToothIcon, CurrencyDollarIcon } from './components/Icons';

const App: React.FC = () => {
  const commonLinkClasses = "flex items-center px-4 py-2 text-sm font-medium rounded-lg transition-colors duration-200";
  const activeLinkClasses = "bg-sky-100 text-sky-700";
  const inactiveLinkClasses = "text-slate-600 hover:bg-slate-200 hover:text-slate-800";

  return (
    <TuitionDataProvider>
      <HashRouter>
        <div className="flex h-screen bg-slate-100 font-sans">
          <aside className="w-64 flex-shrink-0 bg-white border-r border-slate-200 flex flex-col">
            <div className="h-16 flex items-center justify-center px-4 border-b border-slate-200">
              <CurrencyDollarIcon className="h-8 w-8 text-sky-600" />
              <h1 className="ml-2 text-xl font-bold text-slate-800">Tuition Tracker</h1>
            </div>
            <nav className="flex-1 p-4 space-y-2">
              <NavLink to="/" className={({ isActive }) => `${commonLinkClasses} ${isActive ? activeLinkClasses : inactiveLinkClasses}`}>
                <HomeIcon className="h-5 w-5 mr-3" />
                Dashboard
              </NavLink>
              <NavLink to="/sessions" className={({ isActive }) => `${commonLinkClasses} ${isActive ? activeLinkClasses : inactiveLinkClasses}`}>
                <ListBulletIcon className="h-5 w-5 mr-3" />
                Manage Sessions
              </NavLink>
              <NavLink to="/settings" className={({ isActive }) => `${commonLinkClasses} ${isActive ? activeLinkClasses : inactiveLinkClasses}`}>
                <Cog6ToothIcon className="h-5 w-5 mr-3" />
                Payment Settings
              </NavLink>
            </nav>
            <div className="p-4 border-t border-slate-200">
              <p className="text-xs text-slate-500">&copy; 2024 Tuition Tracker. All rights reserved.</p>
            </div>
          </aside>
          <main className="flex-1 overflow-y-auto p-8">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/sessions" element={<SessionManager />} />
              <Route path="/settings" element={<Settings />} />
            </Routes>
          </main>
        </div>
      </HashRouter>
    </TuitionDataProvider>
  );
};

export default App;
