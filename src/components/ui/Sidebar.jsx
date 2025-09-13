import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';

const Sidebar = ({ isCollapsed = false, onToggle }) => {
  const [contextualResources, setContextualResources] = useState([]);
  const [userMoodContext, setUserMoodContext] = useState('neutral');
  const location = useLocation();
  const navigate = useNavigate();

  // Contextual resources based on current page and user state
  const resourcesByContext = {
    '/student-dashboard': [
      { title: 'Daily Wellness Tips', icon: 'Lightbulb', type: 'tip' },
      { title: 'Breathing Exercises', icon: 'Wind', type: 'exercise' },
      { title: 'Campus Resources', icon: 'MapPin', type: 'resource' }
    ],
    '/psychological-screening': [
      { title: 'Understanding Your Results', icon: 'BookOpen', type: 'guide' },
      { title: 'Next Steps Guide', icon: 'ArrowRight', type: 'guide' },
      { title: 'Professional Support Options', icon: 'UserCheck', type: 'resource' }
    ],
    '/counselor-booking': [
      { title: 'Preparing for Your Session', icon: 'FileText', type: 'guide' },
      { title: 'What to Expect', icon: 'Info', type: 'info' },
      { title: 'Insurance & Payment', icon: 'CreditCard', type: 'info' }
    ],
    '/peer-support-forum': [
      { title: 'Community Guidelines', icon: 'Shield', type: 'guide' },
      { title: 'Healthy Communication', icon: 'MessageCircle', type: 'tip' },
      { title: 'Reporting & Safety', icon: 'AlertTriangle', type: 'safety' }
    ],
    '/admin-analytics-dashboard': [
      { title: 'Data Privacy Guidelines', icon: 'Lock', type: 'guide' },
      { title: 'Intervention Protocols', icon: 'AlertCircle', type: 'protocol' },
      { title: 'Reporting Standards', icon: 'BarChart', type: 'guide' }
    ]
  };

  const quickActions = [
    { 
      label: 'Daily Check-in', 
      icon: 'Heart', 
      action: () => console.log('Daily check-in'),
      description: 'Track your mood'
    },
    { 
      label: 'Emergency Support', 
      icon: 'Phone', 
      action: () => console.log('Emergency support'),
      description: 'Immediate help',
      variant: 'destructive'
    },
    { 
      label: 'Mindfulness Timer', 
      icon: 'Clock', 
      action: () => console.log('Mindfulness timer'),
      description: 'Guided meditation'
    }
  ];

  const wellnessTools = [
    { name: 'Mood Tracker', icon: 'TrendingUp', path: '/mood-tracker' },
    { name: 'Journal', icon: 'BookOpen', path: '/journal' },
    { name: 'Relaxation', icon: 'Waves', path: '/relaxation' },
    { name: 'Goals', icon: 'Target', path: '/goals' }
  ];

  useEffect(() => {
    // Update contextual resources based on current route
    const currentResources = resourcesByContext?.[location?.pathname] || [];
    setContextualResources(currentResources);
  }, [location?.pathname]);

  const handleResourceClick = (resource) => {
    console.log('Opening resource:', resource?.title);
    // In a real app, this would open the resource content
  };

  const handleToolClick = (path) => {
    navigate(path);
  };

  const isAdminRoute = location?.pathname === '/admin-analytics-dashboard';

  // Show collapsible sidebar only on Admin Analytics page
  if (!isAdminRoute) {
    return null;
  }

  return (
    <>
      {/* Sidebar */}
      <aside className={`fixed left-0 top-16 bottom-0 z-sidebar bg-card border-r border-border transition-all duration-300 ${
        isCollapsed ? 'w-16' : 'w-80'
      } lg:translate-x-0 ${isCollapsed ? 'translate-x-0' : 'translate-x-0'}`}>
        
        {/* Sidebar Header */}
        <div className="p-4 border-b border-border">
          <div className="flex items-center justify-between">
            {!isCollapsed && (
              <h2 className="font-heading font-medium text-foreground">
                Wellness Resources
              </h2>
            )}
            <Button
              variant="ghost"
              size="icon"
              onClick={onToggle}
              className="touch-target"
              iconName={isCollapsed ? "ChevronRight" : "ChevronLeft"}
              iconSize={20}
              aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
            />
          </div>
        </div>

        <div className="flex flex-col h-full overflow-y-auto">
          {/* Admin: Contextual Resources */}
          {!isCollapsed && contextualResources?.length > 0 && (
            <div className="p-4 border-b border-border">
              <h3 className="font-caption font-medium text-sm text-muted-foreground mb-3 uppercase tracking-wide">
                Admin Resources
              </h3>
              <div className="space-y-3">
                {contextualResources?.map((resource, index) => (
                  <div
                    key={index}
                    onClick={() => handleResourceClick(resource)}
                    className="conversation-card cursor-pointer hover:shadow-soft-2 transition-gentle"
                  >
                    <div className="flex items-start space-x-3">
                      <div className={`p-2 rounded-soft ${
                        resource?.type === 'protocol' ? 'bg-warning/10 text-warning' :
                        resource?.type === 'guide' ? 'bg-primary/10 text-primary' : 'bg-muted'
                      }`}>
                        <Icon name={resource?.icon} size={16} color="currentColor" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-medium text-sm text-foreground mb-1">
                          {resource?.title}
                        </h4>
                        <p className="text-xs text-muted-foreground">
                          Tap to open
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Admin: Tools (collapsed icon-only) */}
          <div className="p-4 border-b border-border">
            {!isCollapsed && (
              <h3 className="font-caption font-medium text-sm text-muted-foreground mb-3 uppercase tracking-wide">
                Tools
              </h3>
            )}
            <div className={`${isCollapsed ? 'space-y-2' : 'grid grid-cols-2 gap-2'}`}>
              {wellnessTools?.map((tool, index) => (
                <Button
                  key={index}
                  variant="ghost"
                  size={isCollapsed ? "icon" : "sm"}
                  onClick={() => handleToolClick(tool?.path)}
                  className={`${isCollapsed ? 'w-full' : 'justify-start'} transition-gentle hover:bg-muted`}
                  iconName={tool?.icon}
                  iconPosition={isCollapsed ? undefined : "left"}
                  iconSize={16}
                  title={isCollapsed ? tool?.name : undefined}
                >
                  {!isCollapsed && tool?.name}
                </Button>
              ))}
            </div>
          </div>

          {/* Privacy Reminder */}
          {!isCollapsed && (
            <div className="p-4 mt-auto border-t border-border">
              <div className="conversation-card bg-muted/50">
                <div className="flex items-start space-x-3">
                  <Icon name="Shield" size={16} color="var(--color-primary)" />
                  <div>
                    <p className="text-xs text-muted-foreground font-caption">
                      All analytics preserve student anonymity and follow policy.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </aside>
      {/* Main content offset */}
      <div className={`transition-all duration-300 ${isCollapsed ? 'lg:ml-16' : 'lg:ml-80'}`} />
    </>
  );
};

export default Sidebar;