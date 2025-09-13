import React from 'react';
import Icon from '../../../components/AppIcon';

const ForumStats = ({ stats }) => {
  const statItems = [
    {
      label: 'Active Discussions',
      value: stats?.activeThreads,
      icon: 'MessageCircle',
      color: 'text-primary',
      bgColor: 'bg-primary/10'
    },
    {
      label: 'Community Members',
      value: stats?.totalMembers,
      icon: 'Users',
      color: 'text-accent',
      bgColor: 'bg-accent/10'
    },
    {
      label: 'Helpful Responses',
      value: stats?.helpfulResponses,
      icon: 'ThumbsUp',
      color: 'text-success',
      bgColor: 'bg-success/10'
    },
    {
      label: 'Online Now',
      value: stats?.onlineUsers,
      icon: 'Circle',
      color: 'text-success',
      bgColor: 'bg-success/10'
    }
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
      {statItems?.map((item, index) => (
        <div key={index} className="conversation-card text-center">
          <div className={`inline-flex items-center justify-center w-12 h-12 rounded-gentle mb-3 ${item?.bgColor}`}>
            <Icon name={item?.icon} size={20} color={`var(--color-${item?.color?.replace('text-', '')})`} />
          </div>
          <div className="font-heading font-semibold text-2xl text-foreground mb-1">
            {item?.value?.toLocaleString()}
          </div>
          <div className="text-sm text-muted-foreground font-caption">
            {item?.label}
          </div>
        </div>
      ))}
    </div>
  );
};

export default ForumStats;