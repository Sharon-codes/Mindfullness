import React from 'react';
import Icon from '../../../components/AppIcon';

const PrivacyAssurance = () => {
  const privacyFeatures = [
    {
      icon: 'Shield',
      title: 'Complete Anonymity',
      description: 'Your identity remains completely private with auto-generated anonymous IDs'
    },
    {
      icon: 'Lock',
      title: 'End-to-End Encryption',
      description: 'All your data is encrypted before transmission and storage'
    },
    {
      icon: 'Eye',
      title: 'No Personal Tracking',
      description: 'We never collect personally identifiable information or browsing history'
    }
  ];

  const certifications = [
    {
      name: 'UGC Approved',
      icon: 'Award',
      description: 'University Grants Commission certified platform'
    },
    {
      name: 'NIMHANS Endorsed',
      icon: 'Heart',
      description: 'National Institute of Mental Health endorsed'
    },
    {
      name: 'ISO 27001',
      icon: 'Shield',
      description: 'International security standard compliant'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Main Privacy Message */}
      <div className="conversation-card bg-primary/5 border border-primary/20">
        <div className="flex items-start space-x-4">
          <div className="p-3 bg-primary/10 rounded-full">
            <Icon name="Shield" size={24} color="var(--color-primary)" />
          </div>
          <div className="flex-1">
            <h3 className="font-heading font-semibold text-lg text-foreground mb-2">
              Your Privacy is Our Priority
            </h3>
            <p className="text-muted-foreground font-caption leading-relaxed">
              Create your anonymous account with complete confidence. We use advanced encryption 
              and never store personal identifiers, ensuring your mental health journey remains 
              completely private and secure.
            </p>
          </div>
        </div>
      </div>
      {/* Privacy Features */}
      <div className="grid gap-4 md:grid-cols-3">
        {privacyFeatures?.map((feature, index) => (
          <div key={index} className="conversation-card hover:shadow-soft-2 transition-gentle">
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 bg-success/10 text-success rounded-full mb-3">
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
      {/* Trust Signals */}
      <div className="conversation-card bg-muted/30">
        <div className="text-center mb-4">
          <h4 className="font-heading font-medium text-foreground mb-2">
            Trusted by Educational Institutions
          </h4>
          <p className="text-sm text-muted-foreground font-caption">
            Certified and endorsed by leading mental health organizations
          </p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {certifications?.map((cert, index) => (
            <div key={index} className="flex items-center space-x-3 p-3 bg-card rounded-soft">
              <div className="p-2 bg-accent/10 text-accent rounded-soft">
                <Icon name={cert?.icon} size={16} color="currentColor" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-medium text-sm text-foreground">
                  {cert?.name}
                </div>
                <div className="text-xs text-muted-foreground">
                  {cert?.description}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PrivacyAssurance;