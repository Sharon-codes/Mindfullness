import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ScreeningSelector = ({ onSelectScreening, completedScreenings }) => {
  const screeningTools = [
    {
      id: 'phq-9',
      name: 'PHQ-9 Depression Screening',
      shortName: 'Depression Assessment',
      description: 'Assess symptoms of depression and low mood over the past two weeks. This tool helps identify patterns that may indicate depressive episodes.',
      duration: '3-5 minutes',
      questions: 9,
      icon: 'Brain',
      color: 'primary',
      benefits: [
        'Identify depressive symptoms early',
        'Track mood patterns over time',
        'Get personalized resource recommendations',
        'Understand when to seek professional help'
      ],
      lastCompleted: completedScreenings?.['phq-9']
    },
    {
      id: 'gad-7',
      name: 'GAD-7 Anxiety Screening',
      shortName: 'Anxiety Assessment',
      description: 'Evaluate symptoms of generalized anxiety disorder and excessive worry. This screening helps identify anxiety patterns affecting daily life.',
      duration: '2-4 minutes',
      questions: 7,
      icon: 'Heart',
      color: 'accent',
      benefits: [
        'Recognize anxiety symptoms and triggers',
        'Understand worry patterns',
        'Access anxiety management resources',
        'Learn when professional support is helpful'
      ],
      lastCompleted: completedScreenings?.['gad-7']
    }
  ];

  const formatLastCompleted = (date) => {
    if (!date) return null;
    const now = new Date();
    const completed = new Date(date);
    const diffDays = Math.floor((now - completed) / (1000 * 60 * 60 * 24));
    
    if (diffDays === 0) return 'Today';
    if (diffDays === 1) return 'Yesterday';
    if (diffDays < 7) return `${diffDays} days ago`;
    if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`;
    return `${Math.floor(diffDays / 30)} months ago`;
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="font-heading font-semibold text-3xl text-foreground mb-4">
          Mental Health Screening Tools
        </h1>
        <p className="text-muted-foreground font-caption text-lg max-w-2xl mx-auto">
          Take a few minutes to assess your mental wellbeing. These confidential screenings 
          help you understand your current state and connect you with appropriate resources.
        </p>
      </div>
      {/* Screening Tools Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {screeningTools?.map((tool) => (
          <div key={tool?.id} className="conversation-card hover:shadow-soft-2 transition-all duration-300">
            {/* Tool Header */}
            <div className="flex items-start space-x-4 mb-4">
              <div className={`p-3 rounded-gentle bg-${tool?.color}/10 text-${tool?.color}`}>
                <Icon name={tool?.icon} size={24} color="currentColor" />
              </div>
              <div className="flex-1">
                <h3 className="font-heading font-semibold text-xl text-foreground mb-1">
                  {tool?.shortName}
                </h3>
                <p className="text-sm text-muted-foreground font-caption">
                  {tool?.name}
                </p>
              </div>
              {tool?.lastCompleted && (
                <div className="text-xs text-muted-foreground bg-muted px-2 py-1 rounded-full">
                  Last: {formatLastCompleted(tool?.lastCompleted)}
                </div>
              )}
            </div>

            {/* Description */}
            <p className="text-muted-foreground font-caption mb-4 leading-relaxed">
              {tool?.description}
            </p>

            {/* Tool Details */}
            <div className="flex items-center space-x-6 mb-4 text-sm text-muted-foreground">
              <div className="flex items-center space-x-2">
                <Icon name="Clock" size={16} color="currentColor" />
                <span>{tool?.duration}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Icon name="FileText" size={16} color="currentColor" />
                <span>{tool?.questions} questions</span>
              </div>
              <div className="flex items-center space-x-2">
                <Icon name="Shield" size={16} color="currentColor" />
                <span>Anonymous</span>
              </div>
            </div>

            {/* Benefits */}
            <div className="mb-6">
              <h4 className="font-medium text-foreground mb-3 text-sm">What you'll learn:</h4>
              <div className="space-y-2">
                {tool?.benefits?.map((benefit, index) => (
                  <div key={index} className="flex items-start space-x-2">
                    <Icon name="Check" size={14} color="var(--color-success)" className="mt-0.5 flex-shrink-0" />
                    <span className="text-sm text-muted-foreground font-caption">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Action Button */}
            <Button
              variant="default"
              size="lg"
              onClick={() => onSelectScreening(tool?.id)}
              className="w-full transition-gentle"
              iconName="ArrowRight"
              iconPosition="right"
              iconSize={18}
            >
              {tool?.lastCompleted ? 'Retake Assessment' : 'Start Assessment'}
            </Button>
          </div>
        ))}
      </div>
      {/* Information Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
        {/* Privacy Card */}
        <div className="conversation-card bg-success/5 border border-success/20">
          <div className="flex items-start space-x-3">
            <Icon name="Shield" size={20} color="var(--color-success)" />
            <div>
              <h3 className="font-medium text-foreground mb-2">Complete Privacy</h3>
              <p className="text-sm text-muted-foreground font-caption">
                Your responses are completely anonymous. No personal information is stored, 
                and results are used only to provide you with helpful resources and support.
              </p>
            </div>
          </div>
        </div>

        {/* Professional Support Card */}
        <div className="conversation-card bg-primary/5 border border-primary/20">
          <div className="flex items-start space-x-3">
            <Icon name="UserCheck" size={20} color="var(--color-primary)" />
            <div>
              <h3 className="font-medium text-foreground mb-2">Professional Guidance</h3>
              <p className="text-sm text-muted-foreground font-caption">
                These tools are clinically validated but not diagnostic. Based on your results, 
                we'll recommend appropriate resources and professional support options.
              </p>
            </div>
          </div>
        </div>
      </div>
      {/* Cultural Sensitivity Note */}
      <div className="conversation-card border-l-4 border-l-accent">
        <div className="flex items-start space-x-3">
          <Icon name="Globe" size={20} color="var(--color-accent)" />
          <div>
            <h3 className="font-medium text-foreground mb-2">Culturally Appropriate Care</h3>
            <p className="text-muted-foreground font-caption">
              These screening tools have been adapted for Indian student populations and consider 
              cultural contexts in mental health. If any questions feel inappropriate for your 
              background, please discuss this with a counselor when reviewing your results.
            </p>
          </div>
        </div>
      </div>
      {/* Support Resources */}
      <div className="text-center p-6 bg-muted/20 rounded-gentle">
        <h3 className="font-heading font-medium text-lg text-foreground mb-2">
          Need Support Right Now?
        </h3>
        <p className="text-muted-foreground font-caption mb-4">
          If you're experiencing a mental health crisis, don't wait for screening results.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Button
            variant="destructive"
            size="sm"
            onClick={() => console.log('Crisis support')}
            iconName="Phone"
            iconPosition="left"
            iconSize={16}
          >
            Crisis Support: 988
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => console.log('Campus counseling')}
            iconName="MapPin"
            iconPosition="left"
            iconSize={16}
          >
            Campus Counseling
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ScreeningSelector;