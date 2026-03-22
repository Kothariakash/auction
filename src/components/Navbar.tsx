import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Trophy, Home, Users, Gavel } from 'lucide-react';

const Navbar: React.FC = () => {
  const location = useLocation();

  const navItems = [
    { path: '/', label: 'Home', icon: Home },
    { path: '/auction', label: 'Auction', icon: Gavel },
    { path: '/teams', label: 'Teams', icon: Users },
  ];

  return (
    <nav className="bg-stadium-light border-b border-cricket-green/30 sticky top-0 z-50 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-3">
              <img 
                src="/GPL_logo.jpg" 
                alt="GPL Logo" 
                className="w-10 h-10 rounded-full object-cover"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.style.display = 'none';
                  target.nextElementSibling?.classList.remove('hidden');
                }}
              />
              <div className="w-10 h-10 bg-cricket-gold rounded-full flex items-center justify-center hidden">
                <Trophy className="w-6 h-6 text-stadium-dark" />
              </div>
              <span className="text-xl font-bold text-cricket-gold">GPL Auction 2024</span>
            </Link>
          </div>
          
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = location.pathname === item.path;
                
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
                      isActive
                        ? 'bg-cricket-green/20 text-cricket-gold border border-cricket-green/50'
                        : 'text-gray-300 hover:bg-cricket-green/10 hover:text-cricket-gold'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </div>
          </div>
          
          <div className="md:hidden">
            <div className="flex space-x-2">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = location.pathname === item.path;
                
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`p-2 rounded-md transition-all duration-200 ${
                      isActive
                        ? 'bg-cricket-green/20 text-cricket-gold'
                        : 'text-gray-300 hover:bg-cricket-green/10 hover:text-cricket-gold'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
