import React, { useState } from 'react';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const AnonymousIdDisplay = ({ anonymousId, onContinue }) => {
  const [copied, setCopied] = useState(false);

  const handleCopyId = async () => {
    try {
      await navigator.clipboard?.writeText(anonymousId);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.error('Failed to copy ID:', error);
    }
  };

  const securityFeatures = [
    {
      icon: 'Key',
      title: 'Unique Identifier',
      description: 'Your anonymous ID is cryptographically generated and cannot be traced back to you'
    },
    {
      icon: 'Database',
      title: 'Secure Storage',
      description: 'All your data is linked only to this ID, never to personal information'
    },
    {
      icon: 'RefreshCw',
      title: 'Session Recovery',
      description: 'Use this ID to recover your account if you clear browser data'
    }
  ];

  return (
    <div className="max-w-2xl mx-auto">
      <div className="conversation-card text-center">
        <div className="inline-flex items-center justify-center w-20 h-20 bg-success/10 rounded-full mb-6">
          <Icon name="CheckCircle" size={40} color="var(--color-success)" />
        </div>

        <h2 className="font-heading font-semibold text-2xl text-foreground mb-3">
          Account Created Successfully!
        </h2>
        
        <p className="text-muted-foreground font-caption mb-8 leading-relaxed">
          Welcome to Mindful Campus! Your anonymous account has been created with complete privacy protection.
        </p>

        {/* Anonymous ID Display */}
        <div className="bg-muted/30 rounded-soft p-6 mb-8">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-heading font-medium text-foreground">
              Your Anonymous ID
            </h3>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleCopyId}
              iconName={copied ? "Check" : "Copy"}
              iconPosition="left"
              iconSize={16}
            >
              {copied ? 'Copied!' : 'Copy ID'}
            </Button>
          </div>
          
          <div className="bg-card border border-border rounded-soft p-4 mb-4">
            <code className="font-mono text-primary text-lg break-all">
              {anonymousId}
            </code>
          </div>
          
          <p className="text-sm text-muted-foreground font-caption">
            Save this ID safely. You'll need it to recover your account if you clear your browser data.
          </p>
        </div>

        {/* Security Features */}
        <div className="grid gap-4 md:grid-cols-3 mb-8">
          {securityFeatures?.map((feature, index) => (
            <div key={index} className="conversation-card bg-muted/20 hover:bg-muted/30 transition-gentle">
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-primary/10 text-primary rounded-full mb-3">
                  <Icon name={feature?.icon} size={20} color="currentColor" />
                </div>
                <h4 className="font-medium text-foreground mb-2">
                  {feature?.title}
                </h4>
                <p className="text-sm text-muted-foreground font-caption">
                  {feature?.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Privacy Reminder */}
        <div className="bg-primary/5 border border-primary/20 rounded-soft p-4 mb-8">
          <div className="flex items-start space-x-3">
            <Icon name="Shield" size={20} color="var(--color-primary)" />
            <div className="text-left">
              <h4 className="font-medium text-foreground mb-1">
                Complete Privacy Guaranteed
              </h4>
              <p className="text-sm text-muted-foreground font-caption">
                Your real identity is never stored or transmitted. All interactions remain completely anonymous 
                and confidential, giving you the freedom to seek help without fear of judgment.
              </p>
            </div>
          </div>
        </div>

        {/* Continue Button */}
        <Button
          variant="default"
          size="lg"
          fullWidth
          onClick={onContinue}
          iconName="ArrowRight"
          iconPosition="right"
          className="mb-4"
        >
          Continue to Dashboard
        </Button>

        <p className="text-sm text-muted-foreground font-caption">
          You can start your mental health journey immediately with complete confidence in your privacy.
        </p>
      </div>
    </div>
  );
};

export default AnonymousIdDisplay;