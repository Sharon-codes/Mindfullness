import React from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const WellnessResources = () => {
  const navigate = useNavigate();

  const resourceCategories = [
    {
      id: 'sleep',
      title: 'Sleep Wellness',
      description: 'Improve your sleep quality',
      icon: 'Moon',
      color: 'bg-blue-50 text-blue-600 border-blue-200',
      resourceCount: 12,
      path: '/resources/sleep'
    },
    {
      id: 'exercise',
      title: 'Physical Activity',
      description: 'Stay active and healthy',
      icon: 'Zap',
      color: 'bg-green-50 text-green-600 border-green-200',
      resourceCount: 8,
      path: '/resources/exercise'
    },
    {
      id: 'meditation',
      title: 'Mindfulness',
      description: 'Practice meditation and mindfulness',
      icon: 'Brain',
      color: 'bg-purple-50 text-purple-600 border-purple-200',
      resourceCount: 15,
      path: '/resources/meditation'
    },
    {
      id: 'nutrition',
      title: 'Nutrition',
      description: 'Healthy eating for mental wellness',
      icon: 'Apple',
      color: 'bg-orange-50 text-orange-600 border-orange-200',
      resourceCount: 10,
      path: '/resources/nutrition'
    },
    {
      id: 'stress',
      title: 'Stress Management',
      description: 'Cope with academic stress',
      icon: 'Shield',
      color: 'bg-red-50 text-red-600 border-red-200',
      resourceCount: 18,
      path: '/resources/stress'
    },
    {
      id: 'social',
      title: 'Social Connection',
      description: 'Build meaningful relationships',
      icon: 'Users',
      color: 'bg-pink-50 text-pink-600 border-pink-200',
      resourceCount: 7,
      path: '/resources/social'
    }
  ];

  const handleResourceClick = (resource) => {
    console.log('Opening resource:', resource?.title);
    // In a real app, this would navigate to the resource page
  };

  return (
    <div className="conversation-card">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="font-heading text-xl font-semibold text-foreground mb-1">
            Wellness Resources
          </h2>
          <p className="text-sm text-muted-foreground font-caption">
            Explore tools and guides for your mental health journey
          </p>
        </div>
        <Button
          variant="outline"
          size="sm"
          iconName="ExternalLink"
          iconPosition="right"
          iconSize={14}
        >
          View All
        </Button>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {resourceCategories?.map((resource) => (
          <div
            key={resource?.id}
            onClick={() => handleResourceClick(resource)}
            className={`p-4 rounded-soft border cursor-pointer transition-gentle hover:shadow-soft-1 ${resource?.color}`}
          >
            <div className="flex items-start justify-between mb-3">
              <div className="p-2 bg-white/50 rounded-soft">
                <Icon name={resource?.icon} size={20} color="currentColor" />
              </div>
              <span className="text-xs font-medium bg-white/70 px-2 py-1 rounded-full">
                {resource?.resourceCount} resources
              </span>
            </div>
            
            <h3 className="font-medium text-sm text-foreground mb-1">
              {resource?.title}
            </h3>
            <p className="text-xs text-muted-foreground font-caption">
              {resource?.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WellnessResources;