import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const PrivacyReminder = () => {
  const [isDismissed, setIsDismissed] = useState(false);

  if (isDismissed) return null;

  return (
    <div className="conversation-card bg-muted/30 border-primary/20">
      <div className="flex items-start space-x-4">
        <div className="p-2 bg-primary/10 rounded-soft text-primary">
          <Icon name="Shield" size={20} color="currentColor" />
        </div>
        
        <div className="flex-1 min-w-0">
          <h3 className="font-medium text-sm text-foreground mb-2">
            Your privacy is protected
          </h3>
          <p className="text-xs text-muted-foreground font-caption mb-3">
            Anonymous by default. Encrypted in transit. Your data stays with you.
          </p>
          
          <div className="flex items-center space-x-3">
            <div className="flex items-center space-x-1 text-xs text-success">
              <Icon name="Check" size={12} color="currentColor" />
              <span>Encrypted</span>
            </div>
            <div className="flex items-center space-x-1 text-xs text-success">
              <Icon name="Check" size={12} color="currentColor" />
              <span>Anonymous sessions</span>
            </div>
            <div className="flex items-center space-x-1 text-xs text-success">
              <Icon name="Check" size={12} color="currentColor" />
              <span>HIPAA compliant</span>
            </div>
          </div>
        </div>
        
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setIsDismissed(true)}
          className="text-muted-foreground hover:text-foreground"
          iconName="X"
          iconSize={16}
          aria-label="Dismiss privacy notice"
        />
      </div>
    </div>
  );
};

export default PrivacyReminder;