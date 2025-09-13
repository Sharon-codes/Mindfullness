import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const RecentActivity = ({ activities }) => {
  const getActivityIcon = (type) => {
    const iconMap = {
      'screening': 'ClipboardList',
      'forum': 'MessageSquare',
      'appointment': 'Calendar',
      'checkin': 'Heart',
      'chat': 'MessageCircle',
      'resource': 'BookOpen'
    };
    return iconMap?.[type] || 'Activity';
  };

  const getActivityColor = (type) => {
    const colorMap = {
      'screening': 'text-primary',
      'forum': 'text-accent',
      'appointment': 'text-success',
      'checkin': 'text-error',
      'chat': 'text-secondary',
      'resource': 'text-warning'
    };
    return colorMap?.[type] || 'text-muted-foreground';
  };

  const formatTimeAgo = (timestamp) => {
    const now = new Date();
    const time = new Date(timestamp);
    const diffInHours = Math.floor((now - time) / (1000 * 60 * 60));
    
    if (diffInHours < 1) return 'Just now';
    if (diffInHours < 24) return `${diffInHours}h ago`;
    const diffInDays = Math.floor(diffInHours / 24);
    return `${diffInDays}d ago`;
  };

  return (
    <div className="conversation-card">
      <div className="flex items-center justify-between mb-6">
        <h2 className="font-heading text-xl font-semibold text-foreground">
          Recent Activity
        </h2>
        <Button
          variant="ghost"
          size="sm"
          iconName="MoreHorizontal"
          iconSize={16}
        >
          View All
        </Button>
      </div>
      <div className="space-y-4">
        {activities?.length === 0 ? (
          <div className="text-center py-8">
            <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
              <Icon name="Activity" size={24} color="var(--color-muted-foreground)" />
            </div>
            <p className="text-muted-foreground font-caption">
              No recent activity. Start your wellness journey today!
            </p>
          </div>
        ) : (
          activities?.map((activity) => (
            <div
              key={activity?.id}
              className="flex items-start space-x-4 p-4 rounded-soft hover:bg-muted/50 transition-gentle"
            >
              <div className={`p-2 rounded-soft bg-muted ${getActivityColor(activity?.type)}`}>
                <Icon name={getActivityIcon(activity?.type)} size={16} color="currentColor" />
              </div>
              
              <div className="flex-1 min-w-0">
                <h4 className="font-medium text-sm text-foreground mb-1">
                  {activity?.title}
                </h4>
                <p className="text-xs text-muted-foreground mb-2 font-caption">
                  {activity?.description}
                </p>
                <div className="flex items-center space-x-4">
                  <span className="text-xs text-muted-foreground">
                    {formatTimeAgo(activity?.timestamp)}
                  </span>
                  {activity?.status && (
                    <span className={`text-xs px-2 py-1 rounded-full ${
                      activity?.status === 'completed' ? 'bg-success/10 text-success' :
                      activity?.status === 'pending'? 'bg-warning/10 text-warning' : 'bg-muted text-muted-foreground'
                    }`}>
                      {activity?.status}
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default RecentActivity;