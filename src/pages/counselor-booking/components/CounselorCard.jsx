import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const CounselorCard = ({ counselor, onBookAppointment, selectedSlot }) => {
  const getSpecializationColor = (specialization) => {
    const colors = {
      'Anxiety & Depression': 'bg-blue-100 text-blue-800',
      'Academic Stress': 'bg-green-100 text-green-800',
      'Relationship Issues': 'bg-purple-100 text-purple-800',
      'Crisis Intervention': 'bg-red-100 text-red-800',
      'Trauma & PTSD': 'bg-orange-100 text-orange-800',
      'Eating Disorders': 'bg-pink-100 text-pink-800',
      'Substance Abuse': 'bg-yellow-100 text-yellow-800',
      'Career Counseling': 'bg-indigo-100 text-indigo-800'
    };
    return colors?.[specialization] || 'bg-gray-100 text-gray-800';
  };

  return (
    <div className="conversation-card hover:shadow-soft-2 transition-gentle">
      <div className="flex items-start space-x-4">
        <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
          <Icon name="User" size={24} color="var(--color-primary)" />
        </div>
        
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between mb-2">
            <div>
              <h3 className="font-heading font-semibold text-lg text-foreground">
                {counselor?.name}
              </h3>
              <p className="text-sm text-muted-foreground font-caption">
                {counselor?.credentials} • {counselor?.experience} years experience
              </p>
            </div>
            <div className="flex items-center space-x-1">
              <Icon name="Star" size={16} color="var(--color-warning)" />
              <span className="text-sm font-medium text-foreground">
                {counselor?.rating}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 mb-3">
            {counselor?.specializations?.map((spec, index) => (
              <span
                key={index}
                className={`px-2 py-1 rounded-full text-xs font-medium ${getSpecializationColor(spec)}`}
              >
                {spec}
              </span>
            ))}
          </div>

          <div className="flex items-center space-x-4 text-sm text-muted-foreground mb-3">
            <div className="flex items-center space-x-1">
              <Icon name="Globe" size={14} color="currentColor" />
              <span>{counselor?.languages?.join(', ')}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Icon name="MapPin" size={14} color="currentColor" />
              <span>{counselor?.location}</span>
            </div>
          </div>

          <p className="text-sm text-muted-foreground mb-4 font-caption">
            {counselor?.bio}
          </p>

          <div className="flex items-center justify-between">
            <div className="text-sm">
              <span className="text-muted-foreground">Next available: </span>
              <span className="font-medium text-foreground">
                {counselor?.nextAvailable}
              </span>
            </div>
            
            <Button
              variant="default"
              size="sm"
              onClick={() => onBookAppointment(counselor)}
              iconName="Calendar"
              iconPosition="left"
              iconSize={16}
            >
              Book Appointment
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CounselorCard;