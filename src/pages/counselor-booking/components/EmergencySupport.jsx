import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const EmergencySupport = () => {
  const [showCrisisOverlay, setShowCrisisOverlay] = useState(false);

  const emergencyContacts = [
    {
      name: 'National Suicide Prevention Lifeline',
      number: '988',
      description: '24/7 crisis support and suicide prevention',
      available: '24/7',
      type: 'crisis'
    },
    {
      name: 'Crisis Text Line',
      number: 'Text HOME to 741741',
      description: 'Free, 24/7 crisis support via text',
      available: '24/7',
      type: 'text'
    },
    {
      name: 'Campus Emergency Counseling',
      number: '(555) 123-4567',
      description: 'Immediate campus mental health support',
      available: '24/7',
      type: 'campus'
    },
    {
      name: 'Campus Security',
      number: '(555) 911-HELP',
      description: 'Campus safety and emergency response',
      available: '24/7',
      type: 'security'
    }
  ];

  const getContactIcon = (type) => {
    switch (type) {
      case 'crisis': return 'Phone';
      case 'text': return 'MessageSquare';
      case 'campus': return 'Building';
      case 'security': return 'Shield';
      default: return 'Phone';
    }
  };

  const getContactColor = (type) => {
    switch (type) {
      case 'crisis': return 'var(--color-error)';
      case 'text': return 'var(--color-accent)';
      case 'campus': return 'var(--color-primary)';
      case 'security': return 'var(--color-warning)';
      default: return 'var(--color-primary)';
    }
  };

  return (
    <>
      <div className="conversation-card border-error/20 bg-error/5">
        <div className="flex items-start space-x-4 mb-4">
          <div className="w-12 h-12 bg-error/10 rounded-full flex items-center justify-center breathing-animation">
            <Icon name="AlertTriangle" size={24} color="var(--color-error)" />
          </div>
          <div className="flex-1">
            <h3 className="font-heading font-semibold text-lg text-foreground mb-2">
              Need help now?
            </h3>
            <p className="text-muted-foreground font-caption mb-4">
              If you’re in crisis or thinking about self-harm, support is here 24/7.
            </p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 mb-4">
          <Button
            variant="destructive"
            onClick={() => setShowCrisisOverlay(true)}
            className="flex-1 crisis-support"
            iconName="Phone"
            iconPosition="left"
            iconSize={18}
          >
            Emergency Contacts
          </Button>
          
          <Button
            variant="outline"
            onClick={() => window.open('tel:988')}
            className="flex-1 border-error text-error hover:bg-error hover:text-error-foreground"
            iconName="Phone"
            iconPosition="left"
            iconSize={18}
          >
            Call 988 Now
          </Button>
        </div>

        <div className="p-3 bg-background/50 rounded-soft">
          <p className="text-xs text-muted-foreground font-caption">
            <Icon name="Shield" size={14} color="currentColor" className="inline mr-1" />
            All crisis support interactions are confidential and anonymous. 
            Your safety and privacy are our top priorities.
          </p>
        </div>
      </div>
      {/* Crisis Support Overlay */}
      {showCrisisOverlay && (
        <div className="fixed inset-0 z-50 bg-black bg-opacity-50 flex items-center justify-center p-4">
          <div className="bg-card rounded-gentle max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="font-heading font-semibold text-xl text-foreground">
                  Emergency Support Resources
                </h2>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setShowCrisisOverlay(false)}
                  iconName="X"
                  iconSize={20}
                  aria-label="Close emergency support"
                />
              </div>

              <div className="mb-6 p-4 bg-error/10 border border-error/20 rounded-soft">
                <div className="flex items-start space-x-3">
                  <Icon name="Heart" size={20} color="var(--color-error)" />
                  <div>
                    <h3 className="font-medium text-foreground mb-2">You are not alone</h3>
                    <p className="text-sm text-muted-foreground font-caption">
                      If you’re experiencing thoughts of self-harm or suicide, please reach out now. 
                      You matter. Help is available and confidential.
                    </p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                {emergencyContacts?.map((contact, index) => (
                  <div key={index} className="conversation-card hover:shadow-soft-2 transition-gentle">
                    <div className="flex items-start space-x-3">
                      <div className="w-10 h-10 rounded-full flex items-center justify-center"
                           style={{ backgroundColor: `${getContactColor(contact?.type)}15` }}>
                        <Icon name={getContactIcon(contact?.type)} size={18} color={getContactColor(contact?.type)} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-medium text-foreground mb-1">
                          {contact?.name}
                        </h4>
                        <p className="text-primary font-mono font-medium text-lg mb-1">
                          {contact?.number}
                        </p>
                        <p className="text-sm text-muted-foreground mb-2 font-caption">
                          {contact?.description}
                        </p>
                        <div className="flex items-center justify-between">
                          <span className="text-xs text-success font-medium">
                            Available: {contact?.available}
                          </span>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => {
                              const phoneNumber = contact?.number?.replace(/\D/g, '');
                              window.open(`tel:${phoneNumber}`);
                            }}
                            iconName="Phone"
                            iconPosition="left"
                            iconSize={14}
                          >
                            Call
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="space-y-4">
                <div className="p-4 bg-primary/5 border border-primary/20 rounded-soft">
                  <div className="flex items-start space-x-3">
                    <Icon name="Clock" size={20} color="var(--color-primary)" />
                    <div>
                      <h4 className="font-medium text-foreground mb-2">What to Expect When You Call</h4>
                      <ul className="text-sm text-muted-foreground space-y-1 font-caption">
                        <li>• A trained counselor will listen without judgment</li>
                        <li>• They'll help you work through your immediate crisis</li>
                        <li>• You can remain anonymous if you prefer</li>
                        <li>• They'll help connect you with local resources</li>
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="p-4 bg-success/5 border border-success/20 rounded-soft">
                  <div className="flex items-start space-x-3">
                    <Icon name="Users" size={20} color="var(--color-success)" />
                    <div>
                      <h4 className="font-medium text-foreground mb-2">Additional Support</h4>
                      <ul className="text-sm text-muted-foreground space-y-1 font-caption">
                        <li>• Campus counseling services for ongoing support</li>
                        <li>• Peer support groups and community resources</li>
                        <li>• Online chat and text-based crisis support</li>
                        <li>• Family and friends who care about you</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default EmergencySupport;