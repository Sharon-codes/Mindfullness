import React from 'react';
import Icon from '../../../components/AppIcon';

const WelcomeHeader = ({ userName, currentMood, lastCheckIn }) => {
  const getMoodEmoji = (mood) => {
    const moodMap = {
      'excellent': '😊',
      'good': '🙂',
      'neutral': '😐',
      'low': '😔',
      'struggling': '😰'
    };
    return moodMap?.[mood] || '😐';
  };

  const getMoodColor = (mood) => {
    const colorMap = {
      'excellent': 'text-success',
      'good': 'text-primary',
      'neutral': 'text-muted-foreground',
      'low': 'text-warning',
      'struggling': 'text-error'
    };
    return colorMap?.[mood] || 'text-muted-foreground';
  };

  const getGreeting = () => {
    const hour = new Date()?.getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 17) return 'Good afternoon';
    return 'Good evening';
  };

  return (
    <div className="conversation-card bg-gradient-to-r from-primary/5 to-accent/5 border-primary/10">
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <h1 className="font-heading text-2xl font-semibold text-foreground mb-2">
            {getGreeting()}, {userName}
          </h1>
          <p className="text-muted-foreground font-caption mb-4">
            Welcome back to your wellness journey. How are you feeling today?
          </p>
          
          {currentMood && (
            <div className="flex items-center space-x-3">
              <div className="flex items-center space-x-2">
                <span className="text-2xl">{getMoodEmoji(currentMood)}</span>
                <div>
                  <p className={`font-medium capitalize ${getMoodColor(currentMood)}`}>
                    Feeling {currentMood}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    Last check-in: {lastCheckIn}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
        
        <div className="hidden sm:flex items-center justify-center w-20 h-20 bg-primary/10 rounded-full">
          <Icon name="Heart" size={32} color="var(--color-primary)" />
        </div>
      </div>
    </div>
  );
};

export default WelcomeHeader;