import React, { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showCrisisOverlay, setShowCrisisOverlay] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  // Anonymous user session (simulated)
  const [anonymousUser, setAnonymousUser] = useState(null);

  useEffect(() => {
    const stored = sessionStorage.getItem('anon_user');
    if (stored) {
      setAnonymousUser(JSON.parse(stored));
    } else {
      fetch('/api/auth/anonymous', { method: 'POST' })
        .then(r => r.json())
        .then(u => {
          sessionStorage.setItem('anon_user', JSON.stringify(u));
          setAnonymousUser(u);
        })
        .catch(() => {
          setAnonymousUser({ id: 'anon_local', displayName: 'Anonymous User' });
        });
    }
  }, []);

  const isAdminRoute = location?.pathname === '/admin-analytics-dashboard';

  const studentNavItems = [
    { 
      path: '/student-dashboard', 
      label: 'Dashboard', 
      icon: 'LayoutDashboard',
      description: 'Your wellness hub'
    },
    { 
      path: '/psychological-screening', 
      label: 'Wellness Tools', 
      icon: 'Brain',
      description: 'Self-assessment resources'
    },
    { 
      path: '/counselor-booking', 
      label: 'Get Support', 
      icon: 'Heart',
      description: 'Professional help'
    },
    { 
      path: '/peer-support-forum', 
      label: 'Community', 
      icon: 'Users',
      description: 'Peer support forum'
    }
  ];

  const adminNavItems = [
    { 
      path: '/admin-analytics-dashboard', 
      label: 'Analytics Dashboard', 
      icon: 'BarChart3',
      description: 'Institutional insights'
    }
  ];

  const secondaryItems = [
    { label: 'Settings', icon: 'Settings', action: () => console.log('Settings') },
    { label: 'Help & Support', icon: 'HelpCircle', action: () => console.log('Help') },
    { label: 'Privacy', icon: 'Shield', action: () => console.log('Privacy') }
  ];

  const crisisResources = [
    { name: 'National Suicide Prevention Lifeline', number: '988', available: '24/7' },
    { name: 'Crisis Text Line', number: 'Text HOME to 741741', available: '24/7' },
    { name: 'Campus Counseling Center', number: '(555) 123-4567', available: 'Mon-Fri 8AM-6PM' }
  ];

  const handleNavigation = (path) => {
    navigate(path);
    setIsMenuOpen(false);
  };

  const currentNavItems = isAdminRoute ? adminNavItems : studentNavItems;

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-navigation bg-card border-b border-border">
        <div className="flex items-center justify-between h-16 px-comfortable">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <div className="flex items-center justify-center w-10 h-10 bg-primary rounded-gentle">
              <Icon name="Brain" size={24} color="white" />
            </div>
            <div className="flex flex-col">
              <h1 className="font-heading font-semibold text-lg text-foreground">
                Mindful Campus
              </h1>
              <span className="font-caption text-xs text-muted-foreground">
                Mental Health Support
              </span>
            </div>
          </div>

          {/* Desktop Navigation (minimal labels only) */}
          <nav className="hidden md:flex items-center space-x-1">
            {currentNavItems?.map((item) => (
              <Button
                key={item?.path}
                variant={location?.pathname === item?.path ? "default" : "ghost"}
                onClick={() => handleNavigation(item?.path)}
                className="px-3 py-2 transition-gentle"
              >
                {item?.label}
              </Button>
            ))}
          </nav>

          {/* User Section */}
          <div className="flex items-center space-x-3">
            {/* Anonymous User Indicator */}
            {!isAdminRoute && anonymousUser && (
              <div className="hidden sm:flex items-center space-x-2 anonymous-indicator">
                <Icon name="Shield" size={16} color="currentColor" />
                <span className="text-sm font-caption">
                  {anonymousUser?.displayName}
                </span>
              </div>
            )}

            {/* More Menu */}
            <div className="relative">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="touch-target"
                iconName="MoreVertical"
                iconSize={20}
                aria-label="Open menu"
              />

              {/* Dropdown Menu */}
              {isMenuOpen && (
                <div className="absolute right-0 top-full mt-2 w-64 bg-popover border border-border rounded-soft shadow-soft-2 z-dropdown">
                  <div className="p-2">
                    {/* Mobile Navigation */}
                    <div className="md:hidden mb-2 pb-2 border-b border-border">
                      {currentNavItems?.map((item) => (
                        <button
                          key={item?.path}
                          onClick={() => handleNavigation(item?.path)}
                          className={`w-full flex items-center space-x-3 px-3 py-2 rounded-minimal text-left transition-gentle ${
                            location?.pathname === item?.path 
                              ? 'bg-primary text-primary-foreground' 
                              : 'hover:bg-muted text-foreground'
                          }`}
                        >
                          <Icon name={item?.icon} size={18} color="currentColor" />
                          <div>
                            <div className="font-medium">{item?.label}</div>
                            <div className="text-xs opacity-75">{item?.description}</div>
                          </div>
                        </button>
                      ))}
                    </div>

                    {/* Secondary Items */}
                    {secondaryItems?.map((item) => (
                      <button
                        key={item?.label}
                        onClick={item?.action}
                        className="w-full flex items-center space-x-3 px-3 py-2 rounded-minimal text-left hover:bg-muted transition-gentle"
                      >
                        <Icon name={item?.icon} size={18} color="currentColor" />
                        <span className="font-medium">{item?.label}</span>
                      </button>
                    ))}

                    {/* Mobile Crisis Support */}
                    {!isAdminRoute && (
                      <button
                        onClick={() => {
                          setShowCrisisOverlay(true);
                          setIsMenuOpen(false);
                        }}
                        className="w-full flex items-center space-x-3 px-3 py-2 rounded-minimal text-left bg-error text-error-foreground mt-2"
                      >
                        <Icon name="Phone" size={18} color="currentColor" />
                        <span className="font-medium">Crisis Support</span>
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>
      {/* Crisis Support Overlay */}
      {showCrisisOverlay && (
        <div className="fixed inset-0 z-crisis bg-black bg-opacity-50 flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-label="Crisis Support Resources">
          <div className="bg-card rounded-gentle max-w-md w-full p-6 shadow-soft-3">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-heading font-semibold text-xl text-foreground">
                Crisis Support Resources
              </h2>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setShowCrisisOverlay(false)}
                iconName="X"
                iconSize={20}
                aria-label="Close"
              />
            </div>

            <p className="text-muted-foreground mb-6 font-caption">
              If you're experiencing a mental health crisis, please reach out for immediate support. 
              You are not alone.
            </p>

            <div className="space-y-4">
              {crisisResources?.map((resource, index) => (
                <div key={index} className="conversation-card">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="font-medium text-foreground mb-1">
                        {resource?.name}
                      </h3>
                      <p className="text-primary font-mono font-medium text-lg mb-1">
                        {resource?.number}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        Available: {resource?.available}
                      </p>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => window.open(`tel:${resource?.number?.replace(/\D/g, '')}`)}
                      iconName="Phone"
                      iconPosition="left"
                      iconSize={16}
                    >
                      Call
                    </Button>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 p-4 bg-muted rounded-soft">
              <p className="text-sm text-muted-foreground font-caption">
                <Icon name="Shield" size={16} color="currentColor" className="inline mr-2" />
                Your privacy is protected. All crisis support interactions remain confidential.
              </p>
            </div>
          </div>
        </div>
      )}
      {/* Overlay backdrop for mobile menu */}
      {isMenuOpen && (
        <div 
          className="fixed inset-0 z-dropdown bg-black bg-opacity-25 md:hidden"
          onClick={() => setIsMenuOpen(false)}
        />
      )}
    </>
  );
};

export default Header;