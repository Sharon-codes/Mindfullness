import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ScreeningIntroduction = ({ onStartScreening, selectedTool }) => {
  const screeningTools = {
    'phq-9': {
      name: 'PHQ-9 Depression Screening',
      description: 'A brief questionnaire to assess symptoms of depression over the past two weeks.',
      duration: '3-5 minutes',
      questions: 9,
      icon: 'Brain',
      color: 'text-primary'
    },
    'gad-7': {
      name: 'GAD-7 Anxiety Screening',
      description: 'A screening tool to identify symptoms of generalized anxiety disorder.',
      duration: '2-4 minutes',
      questions: 7,
      icon: 'Heart',
      color: 'text-accent'
    }
  };

  const currentTool = screeningTools?.[selectedTool];

  const privacyPoints = [
    "Your responses are completely anonymous and confidential",
    "No personal information is stored with your answers",
    "Results are used only to provide you with helpful resources",
    "You can pause or stop the screening at any time"
  ];

  const importantNotes = [
    "This screening is not a diagnosis - only a trained professional can provide that",
    "Answer honestly based on how you\'ve been feeling recently",
    "There are no right or wrong answers",
    "Your wellbeing matters, and seeking help is a sign of strength"
  ];

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      {/* Tool Overview Card */}
      <div className="conversation-card">
        <div className="flex items-start space-x-4">
          <div className={`p-3 rounded-gentle bg-primary/10 ${currentTool?.color}`}>
            <Icon name={currentTool?.icon} size={24} color="currentColor" />
          </div>
          <div className="flex-1">
            <h2 className="font-heading font-semibold text-xl text-foreground mb-2">
              {currentTool?.name}
            </h2>
            <p className="text-muted-foreground mb-4 font-caption">
              {currentTool?.description}
            </p>
            <div className="flex items-center space-x-6 text-sm text-muted-foreground">
              <div className="flex items-center space-x-2">
                <Icon name="Clock" size={16} color="currentColor" />
                <span>{currentTool?.duration}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Icon name="FileText" size={16} color="currentColor" />
                <span>{currentTool?.questions} questions</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Privacy & Confidentiality */}
      <div className="conversation-card">
        <div className="flex items-start space-x-3 mb-4">
          <Icon name="Shield" size={20} color="var(--color-success)" />
          <h3 className="font-heading font-medium text-lg text-foreground">
            Your Privacy is Protected
          </h3>
        </div>
        <div className="space-y-3">
          {privacyPoints?.map((point, index) => (
            <div key={index} className="flex items-start space-x-3">
              <Icon name="Check" size={16} color="var(--color-success)" className="mt-0.5 flex-shrink-0" />
              <p className="text-muted-foreground font-caption">{point}</p>
            </div>
          ))}
        </div>
      </div>
      {/* Important Information */}
      <div className="conversation-card bg-muted/30">
        <div className="flex items-start space-x-3 mb-4">
          <Icon name="Info" size={20} color="var(--color-primary)" />
          <h3 className="font-heading font-medium text-lg text-foreground">
            Before You Begin
          </h3>
        </div>
        <div className="space-y-3">
          {importantNotes?.map((note, index) => (
            <div key={index} className="flex items-start space-x-3">
              <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />
              <p className="text-muted-foreground font-caption">{note}</p>
            </div>
          ))}
        </div>
      </div>
      {/* Cultural Sensitivity Note */}
      <div className="conversation-card border-l-4 border-l-accent">
        <div className="flex items-start space-x-3">
          <Icon name="Globe" size={20} color="var(--color-accent)" />
          <div>
            <h4 className="font-medium text-foreground mb-2">Culturally Appropriate Care</h4>
            <p className="text-muted-foreground font-caption">
              These screening tools have been adapted for Indian student populations. 
              If you feel any questions don't apply to your cultural context, please note this 
              when reviewing your results with a counselor.
            </p>
          </div>
        </div>
      </div>
      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-4 pt-4">
        <Button
          variant="default"
          size="lg"
          onClick={onStartScreening}
          className="flex-1 transition-gentle"
          iconName="ArrowRight"
          iconPosition="right"
          iconSize={20}
        >
          Start Screening
        </Button>
        <Button
          variant="outline"
          size="lg"
          onClick={() => window.history?.back()}
          className="sm:w-auto transition-gentle"
          iconName="ArrowLeft"
          iconPosition="left"
          iconSize={20}
        >
          Go Back
        </Button>
      </div>
      {/* Support Reminder */}
      <div className="text-center p-4 bg-success/5 rounded-gentle border border-success/20">
        <p className="text-sm text-muted-foreground font-caption">
          <Icon name="Heart" size={16} color="var(--color-success)" className="inline mr-2" />
          Remember: Seeking help is a courageous step toward better mental health. 
          You're not alone in this journey.
        </p>
      </div>
    </div>
  );
};

export default ScreeningIntroduction;