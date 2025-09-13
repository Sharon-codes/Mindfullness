import React from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const QuickActionCards = ({ onChatbotOpen, onCrisisSupport }) => {
  const navigate = useNavigate();

  const quickActions = [
    {
      id: 'book-counselor',
      title: 'Book a counselor',
      description: 'Find a time that works for you',
      icon: 'Calendar',
      color: 'bg-primary/10 text-primary border-primary/20',
      action: () => navigate('/counselor-booking'),
      buttonText: 'Book session',
      buttonVariant: 'default'
    },
    {
      id: 'start-screening',
      title: 'Start screening',
      description: 'A quick, private check-in',
      icon: 'Brain',
      color: 'bg-secondary/10 text-secondary border-secondary/20',
      action: () => navigate('/psychological-screening'),
      buttonText: 'Begin',
      buttonVariant: 'default'
    },
    {
      id: 'join-forum',
      title: 'Join the forum',
      description: 'Share and get support',
      icon: 'Users',
      color: 'bg-success/10 text-success border-success/20',
      action: () => navigate('/peer-support-forum'),
      buttonText: 'Open forum',
      buttonVariant: 'default'
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {quickActions?.map((action) => (
        <div
          key={action?.id}
          className={`conversation-card ${action?.color} hover:shadow-soft-2 transition-gentle`}
        >
          <div className="flex flex-col items-center text-center space-y-4">
            <div className="p-4 rounded-full bg-white/50">
              <Icon name={action?.icon} size={32} color="currentColor" />
            </div>
            
            <div className="space-y-2">
              <h3 className="font-heading font-semibold text-lg text-foreground">
                {action?.title}
              </h3>
              <p className="text-sm text-muted-foreground font-caption">
                {action?.description}
              </p>
            </div>
            
            <Button
              variant={action?.buttonVariant}
              onClick={action?.action}
              className="w-full"
              iconName={action?.icon}
              iconPosition="left"
              iconSize={16}
            >
              {action?.buttonText}
            </Button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default QuickActionCards;