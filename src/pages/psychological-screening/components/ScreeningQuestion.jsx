import React from 'react';
import Icon from '../../../components/AppIcon';


const ScreeningQuestion = ({ 
  question, 
  currentAnswer, 
  onAnswerSelect, 
  questionNumber, 
  totalQuestions,
  screeningType 
}) => {
  const responseScales = {
    'phq-9': [
      { value: 0, label: 'Not at all', description: 'Never experienced this' },
      { value: 1, label: 'Several days', description: 'A few times in the past 2 weeks' },
      { value: 2, label: 'More than half the days', description: 'Most days in the past 2 weeks' },
      { value: 3, label: 'Nearly every day', description: 'Almost daily in the past 2 weeks' }
    ],
    'gad-7': [
      { value: 0, label: 'Not at all', description: 'Never bothered by this' },
      { value: 1, label: 'Several days', description: 'Bothered a few times' },
      { value: 2, label: 'More than half the days', description: 'Bothered most days' },
      { value: 3, label: 'Nearly every day', description: 'Bothered almost daily' }
    ]
  };

  const currentScale = responseScales?.[screeningType] || responseScales?.['phq-9'];

  const handleAnswerSelect = (value) => {
    onAnswerSelect(value);
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      {/* Progress Indicator */}
      <div className="conversation-card">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
              <span className="text-sm font-medium text-primary-foreground">
                {questionNumber}
              </span>
            </div>
            <span className="text-sm text-muted-foreground font-caption">
              Question {questionNumber} of {totalQuestions}
            </span>
          </div>
          <div className="text-sm text-muted-foreground">
            {Math.round((questionNumber / totalQuestions) * 100)}% complete
          </div>
        </div>
        
        {/* Progress Bar */}
        <div className="w-full bg-muted rounded-full h-2">
          <div 
            className="bg-primary h-2 rounded-full transition-all duration-300 ease-out"
            style={{ width: `${(questionNumber / totalQuestions) * 100}%` }}
          />
        </div>
      </div>
      {/* Question Card */}
      <div className="conversation-card">
        <div className="mb-6">
          <h2 className="font-heading font-medium text-xl text-foreground mb-4 leading-relaxed">
            {question?.text}
          </h2>
          {question?.context && (
            <p className="text-muted-foreground font-caption text-sm bg-muted/30 p-3 rounded-soft">
              <Icon name="Info" size={16} color="currentColor" className="inline mr-2" />
              {question?.context}
            </p>
          )}
        </div>

        {/* Response Options */}
        <div className="space-y-3">
          <p className="text-sm font-medium text-muted-foreground mb-4 font-caption">
            Over the last 2 weeks, how often have you been bothered by this?
          </p>
          
          {currentScale?.map((option) => (
            <button
              key={option?.value}
              onClick={() => handleAnswerSelect(option?.value)}
              className={`w-full p-4 rounded-gentle border-2 text-left transition-all duration-200 ${
                currentAnswer === option?.value
                  ? 'border-primary bg-primary/5 shadow-soft-1'
                  : 'border-border hover:border-primary/50 hover:bg-muted/30'
              }`}
            >
              <div className="flex items-start space-x-3">
                <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center mt-0.5 ${
                  currentAnswer === option?.value
                    ? 'border-primary bg-primary' :'border-border'
                }`}>
                  {currentAnswer === option?.value && (
                    <Icon name="Check" size={12} color="white" />
                  )}
                </div>
                <div className="flex-1">
                  <div className="font-medium text-foreground mb-1">
                    {option?.label}
                  </div>
                  <div className="text-sm text-muted-foreground font-caption">
                    {option?.description}
                  </div>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
      {/* Cultural Context Note */}
      {question?.culturalNote && (
        <div className="conversation-card bg-accent/5 border-l-4 border-l-accent">
          <div className="flex items-start space-x-3">
            <Icon name="Globe" size={18} color="var(--color-accent)" />
            <div>
              <h4 className="font-medium text-foreground mb-1">Cultural Context</h4>
              <p className="text-sm text-muted-foreground font-caption">
                {question?.culturalNote}
              </p>
            </div>
          </div>
        </div>
      )}
      {/* Support Reminder */}
      <div className="text-center p-3 bg-muted/20 rounded-gentle">
        <p className="text-xs text-muted-foreground font-caption">
          <Icon name="Shield" size={14} color="currentColor" className="inline mr-1" />
          Your responses are anonymous and will help us provide better support resources
        </p>
      </div>
    </div>
  );
};

export default ScreeningQuestion;