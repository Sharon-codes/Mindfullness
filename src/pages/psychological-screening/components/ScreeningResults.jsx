import React from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ScreeningResults = ({ screeningType, score, responses, onRetakeScreening }) => {
  const navigate = useNavigate();

  const interpretations = {
    'phq-9': {
      ranges: [
        { min: 0, max: 4, level: 'minimal', color: 'success', icon: 'Smile' },
        { min: 5, max: 9, level: 'mild', color: 'warning', icon: 'Meh' },
        { min: 10, max: 14, level: 'moderate', color: 'accent', icon: 'Frown' },
        { min: 15, max: 19, level: 'moderately-severe', color: 'error', icon: 'AlertCircle' },
        { min: 20, max: 27, level: 'severe', color: 'error', icon: 'AlertTriangle' }
      ],
      descriptions: {
        'minimal': 'Your responses suggest minimal symptoms of depression. This is a positive indicator of your mental wellbeing.',
        'mild': 'Your responses suggest mild symptoms that may benefit from self-care strategies and wellness resources.',
        'moderate': 'Your responses suggest moderate symptoms. Consider speaking with a counselor for additional support.',
        'moderately-severe': 'Your responses suggest moderately severe symptoms. We recommend connecting with a mental health professional.',
        'severe': 'Your responses suggest severe symptoms. Please consider immediate professional support for your wellbeing.'
      }
    },
    'gad-7': {
      ranges: [
        { min: 0, max: 4, level: 'minimal', color: 'success', icon: 'Smile' },
        { min: 5, max: 9, level: 'mild', color: 'warning', icon: 'Meh' },
        { min: 10, max: 14, level: 'moderate', color: 'accent', icon: 'Frown' },
        { min: 15, max: 21, level: 'severe', color: 'error', icon: 'AlertTriangle' }
      ],
      descriptions: {
        'minimal': 'Your responses suggest minimal anxiety symptoms. This indicates good emotional regulation.',
        'mild': 'Your responses suggest mild anxiety that may benefit from relaxation techniques and stress management.',
        'moderate': 'Your responses suggest moderate anxiety. Consider professional guidance to develop coping strategies.',
        'severe': 'Your responses suggest severe anxiety. We strongly recommend professional support for your wellbeing.'
      }
    }
  };

  const currentInterpretation = interpretations?.[screeningType];
  const currentRange = currentInterpretation?.ranges?.find(range => score >= range?.min && score <= range?.max);
  const description = currentInterpretation?.descriptions?.[currentRange?.level];

  const getRecommendations = (level) => {
    const baseRecommendations = {
      'minimal': [
        { title: 'Maintain Wellness Habits', icon: 'Heart', description: 'Continue your current self-care practices' },
        { title: 'Stress Prevention', icon: 'Shield', description: 'Learn techniques to prevent future stress' },
        { title: 'Peer Support', icon: 'Users', description: 'Connect with others in our community forum' }
      ],
      'mild': [
        { title: 'Self-Care Resources', icon: 'BookOpen', description: 'Explore our wellness resource library' },
        { title: 'Mindfulness Exercises', icon: 'Brain', description: 'Try guided meditation and breathing exercises' },
        { title: 'Lifestyle Changes', icon: 'Activity', description: 'Focus on sleep, exercise, and nutrition' }
      ],
      'moderate': [
        { title: 'Professional Consultation', icon: 'UserCheck', description: 'Schedule a session with a counselor' },
        { title: 'Structured Support', icon: 'Calendar', description: 'Consider regular check-ins and monitoring' },
        { title: 'Comprehensive Resources', icon: 'Library', description: 'Access our full range of support materials' }
      ],
      'moderately-severe': [
        { title: 'Immediate Professional Help', icon: 'Phone', description: 'Connect with a mental health professional today' },
        { title: 'Crisis Support', icon: 'AlertCircle', description: 'Know your emergency support options' },
        { title: 'Ongoing Monitoring', icon: 'TrendingUp', description: 'Regular assessment and professional guidance' }
      ],
      'severe': [
        { title: 'Urgent Professional Support', icon: 'Phone', description: 'Seek immediate professional assistance' },
        { title: 'Crisis Resources', icon: 'AlertTriangle', description: 'Access emergency mental health services' },
        { title: 'Comprehensive Care Plan', icon: 'FileText', description: 'Develop a detailed treatment strategy' }
      ]
    };

    return baseRecommendations?.[level] || baseRecommendations?.['minimal'];
  };

  const recommendations = getRecommendations(currentRange?.level);

  const handleBookCounselor = () => {
    navigate('/counselor-booking');
  };

  const handleExploreResources = () => {
    navigate('/student-dashboard');
  };

  const handleJoinForum = () => {
    navigate('/peer-support-forum');
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      {/* Results Overview */}
      <div className="conversation-card">
        <div className="text-center mb-6">
          <div className={`w-16 h-16 mx-auto mb-4 rounded-full bg-${currentRange?.color}/10 flex items-center justify-center`}>
            <Icon name={currentRange?.icon} size={32} color={`var(--color-${currentRange?.color})`} />
          </div>
          <h2 className="font-heading font-semibold text-2xl text-foreground mb-2">
            Your Screening Results
          </h2>
          <div className="flex items-center justify-center space-x-4 text-sm text-muted-foreground">
            <span>Score: {score}</span>
            <span>•</span>
            <span className={`capitalize text-${currentRange?.color} font-medium`}>
              {currentRange?.level?.replace('-', ' ')} level
            </span>
          </div>
        </div>

        <div className="bg-muted/30 rounded-gentle p-4">
          <p className="text-muted-foreground font-caption leading-relaxed">
            {description}
          </p>
        </div>
      </div>
      {/* Important Disclaimer */}
      <div className="conversation-card border-l-4 border-l-primary">
        <div className="flex items-start space-x-3">
          <Icon name="Info" size={20} color="var(--color-primary)" />
          <div>
            <h3 className="font-medium text-foreground mb-2">Important to Remember</h3>
            <p className="text-muted-foreground font-caption">
              This screening is not a diagnosis. Only a qualified mental health professional can 
              provide a clinical diagnosis. These results are meant to help you understand your 
              current wellbeing and guide you toward appropriate resources.
            </p>
          </div>
        </div>
      </div>
      {/* Recommendations */}
      <div className="conversation-card">
        <h3 className="font-heading font-medium text-lg text-foreground mb-4">
          Recommended Next Steps
        </h3>
        <div className="space-y-4">
          {recommendations?.map((rec, index) => (
            <div key={index} className="flex items-start space-x-3 p-3 rounded-soft hover:bg-muted/30 transition-gentle">
              <div className={`p-2 rounded-soft bg-${currentRange?.color}/10`}>
                <Icon name={rec?.icon} size={18} color={`var(--color-${currentRange?.color})`} />
              </div>
              <div>
                <h4 className="font-medium text-foreground mb-1">{rec?.title}</h4>
                <p className="text-sm text-muted-foreground font-caption">{rec?.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Action Buttons */}
      <div className="space-y-4">
        {(currentRange?.level === 'moderate' || currentRange?.level === 'moderately-severe' || currentRange?.level === 'severe') && (
          <Button
            variant="default"
            size="lg"
            onClick={handleBookCounselor}
            className="w-full transition-gentle"
            iconName="Calendar"
            iconPosition="left"
            iconSize={20}
          >
            Schedule Counselor Session
          </Button>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Button
            variant="outline"
            size="lg"
            onClick={handleExploreResources}
            className="transition-gentle"
            iconName="BookOpen"
            iconPosition="left"
            iconSize={18}
          >
            Explore Resources
          </Button>
          <Button
            variant="outline"
            size="lg"
            onClick={handleJoinForum}
            className="transition-gentle"
            iconName="Users"
            iconPosition="left"
            iconSize={18}
          >
            Join Community
          </Button>
        </div>

        <Button
          variant="ghost"
          size="lg"
          onClick={onRetakeScreening}
          className="w-full transition-gentle"
          iconName="RotateCcw"
          iconPosition="left"
          iconSize={18}
        >
          Retake Screening
        </Button>
      </div>
      {/* Privacy Reminder */}
      <div className="conversation-card bg-success/5 border border-success/20">
        <div className="flex items-start space-x-3">
          <Icon name="Shield" size={18} color="var(--color-success)" />
          <div>
            <h4 className="font-medium text-foreground mb-1">Your Privacy is Protected</h4>
            <p className="text-sm text-muted-foreground font-caption">
              Your screening results are anonymous and confidential. This information helps us 
              provide better resources but is never linked to your personal identity.
            </p>
          </div>
        </div>
      </div>
      {/* Crisis Support */}
      {(currentRange?.level === 'moderately-severe' || currentRange?.level === 'severe') && (
        <div className="conversation-card bg-error/5 border-2 border-error/20">
          <div className="flex items-start space-x-3">
            <Icon name="Phone" size={20} color="var(--color-error)" />
            <div className="flex-1">
              <h4 className="font-medium text-foreground mb-2">Need Immediate Support?</h4>
              <p className="text-sm text-muted-foreground font-caption mb-3">
                If you're having thoughts of self-harm or suicide, please reach out for immediate help.
              </p>
              <div className="space-y-2 text-sm">
                <div className="flex items-center space-x-2">
                  <span className="font-medium">National Suicide Prevention Lifeline:</span>
                  <span className="font-mono text-error">988</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="font-medium">Crisis Text Line:</span>
                  <span className="font-mono text-error">Text HOME to 741741</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ScreeningResults;