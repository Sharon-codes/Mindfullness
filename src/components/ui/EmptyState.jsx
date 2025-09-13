import React from 'react';
import Icon from '../AppIcon';
import Button from './Button';

const EmptyState = ({
  iconName = 'Search',
  title = 'Nothing here yet',
  description = 'Try adjusting your filters or check back later.',
  actionLabel = null,
  onAction = null,
  actionIcon = null,
  className = ''
}) => {
  return (
    <div className={`text-center py-12 ${className}`}>
      <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
        <Icon name={iconName} size={24} color="var(--color-muted-foreground)" />
      </div>
      <h4 className="font-heading font-medium text-foreground mb-2">{title}</h4>
      <p className="text-muted-foreground font-caption mb-4">{description}</p>
      {actionLabel && (
        <Button
          variant="outline"
          onClick={onAction}
          iconName={actionIcon}
          iconPosition="left"
          iconSize={16}
        >
          {actionLabel}
        </Button>
      )}
    </div>
  );
};

export default EmptyState;


