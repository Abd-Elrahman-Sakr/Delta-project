import { Home, BookOpen, FolderKanban, Calendar, Settings } from 'lucide-react';
import { NavLink } from 'react-router';
import { useLanguage } from '../context/LanguageContext';

export function Sidebar() {
  const { t, direction } = useLanguage();

  const navItems = [
    { to: '/', icon: Home, label: t('home') },
    { to: '/academic-plan', icon: BookOpen, label: t('academicPlan') },
    { to: '/projects', icon: FolderKanban, label: t('projects') },
    { to: '/meetings', icon: Calendar, label: t('meetings') },
    { to: '/settings', icon: Settings, label: t('settings') },
  ];

  return (
    <aside className="w-64 bg-white border-e border-gray-200 h-[calc(100vh-4rem)] sticky top-16 overflow-y-auto">
      <nav className="p-4 space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                  isActive
                    ? 'bg-blue-50 text-blue-700 font-medium'
                    : 'text-gray-700 hover:bg-gray-50'
                } ${direction === 'rtl' ? 'flex-row-reverse' : ''}`
              }
            >
              {({ isActive }) => (
                <>
                  <Icon className={`w-5 h-5 ${isActive ? 'text-blue-700' : 'text-gray-500'}`} />
                  <span>{item.label}</span>
                </>
              )}
            </NavLink>
          );
        })}
      </nav>
    </aside>
  );
}
