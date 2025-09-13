import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const BookingConfirmation = ({ appointment, onConfirm, onCancel, onEdit }) => {
  const formatDate = (date) => {
    return date?.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const formatTime = (timeSlot) => {
    const start = new Date(`2000-01-01T${timeSlot.startTime}`);
    const end = new Date(`2000-01-01T${timeSlot.endTime}`);
    return `${start?.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true })} - ${end?.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true })}`;
  };

  return (
    <div className="conversation-card">
      <div className="text-center mb-6">
        <div className="w-16 h-16 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-4">
          <Icon name="Calendar" size={32} color="var(--color-success)" />
        </div>
        <h3 className="font-heading font-semibold text-xl text-foreground mb-2">
          Confirm Your Appointment
        </h3>
        <p className="text-muted-foreground font-caption">
          Please review your appointment details before confirming
        </p>
      </div>
      <div className="space-y-4 mb-6">
        {/* Counselor Info */}
        <div className="flex items-start space-x-4 p-4 bg-muted/30 rounded-soft">
          <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
            <Icon name="User" size={20} color="var(--color-primary)" />
          </div>
          <div className="flex-1">
            <h4 className="font-heading font-semibold text-foreground">
              {appointment?.counselor?.name}
            </h4>
            <p className="text-sm text-muted-foreground">
              {appointment?.counselor?.credentials} • {appointment?.counselor?.specializations?.[0]}
            </p>
            <div className="flex items-center space-x-1 mt-1">
              <Icon name="Star" size={14} color="var(--color-warning)" />
              <span className="text-sm text-muted-foreground">
                {appointment?.counselor?.rating} rating
              </span>
            </div>
          </div>
        </div>

        {/* Appointment Details */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex items-center space-x-3 p-3 border border-border rounded-soft">
            <Icon name="Calendar" size={20} color="var(--color-primary)" />
            <div>
              <p className="text-sm text-muted-foreground">Date</p>
              <p className="font-medium text-foreground">
                {formatDate(appointment?.date)}
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-3 p-3 border border-border rounded-soft">
            <Icon name="Clock" size={20} color="var(--color-primary)" />
            <div>
              <p className="text-sm text-muted-foreground">Time</p>
              <p className="font-medium text-foreground">
                {formatTime(appointment?.timeSlot)}
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-3 p-3 border border-border rounded-soft">
            <Icon name="Users" size={20} color="var(--color-primary)" />
            <div>
              <p className="text-sm text-muted-foreground">Session Type</p>
              <p className="font-medium text-foreground">
                {appointment?.timeSlot?.type}
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-3 p-3 border border-border rounded-soft">
            <Icon name="Timer" size={20} color="var(--color-primary)" />
            <div>
              <p className="text-sm text-muted-foreground">Duration</p>
              <p className="font-medium text-foreground">
                {appointment?.timeSlot?.duration} minutes
              </p>
            </div>
          </div>
        </div>

        {/* Location/Method */}
        <div className="flex items-center space-x-3 p-4 bg-accent/10 rounded-soft">
          <Icon name="MapPin" size={20} color="var(--color-accent)" />
          <div>
            <p className="text-sm text-muted-foreground">Location</p>
            <p className="font-medium text-foreground">
              Campus Counseling Center, Room 204
            </p>
            <p className="text-sm text-muted-foreground mt-1">
              Video call option available upon request
            </p>
          </div>
        </div>
      </div>
      {/* Privacy & Preparation Info */}
      <div className="space-y-4 mb-6">
        <div className="p-4 bg-primary/5 border border-primary/20 rounded-soft">
          <div className="flex items-start space-x-3">
            <Icon name="Shield" size={20} color="var(--color-primary)" />
            <div>
              <h5 className="font-medium text-foreground mb-2">Privacy & Confidentiality</h5>
              <ul className="text-sm text-muted-foreground space-y-1 font-caption">
                <li>• Your identity remains anonymous until you choose to share</li>
                <li>• All sessions are strictly confidential</li>
                <li>• No information shared with academic departments</li>
                <li>• You can cancel or reschedule anytime</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="p-4 bg-success/5 border border-success/20 rounded-soft">
          <div className="flex items-start space-x-3">
            <Icon name="BookOpen" size={20} color="var(--color-success)" />
            <div>
              <h5 className="font-medium text-foreground mb-2">Preparing for Your Session</h5>
              <ul className="text-sm text-muted-foreground space-y-1 font-caption">
                <li>• Arrive 5 minutes early for check-in</li>
                <li>• Bring any questions or concerns you'd like to discuss</li>
                <li>• Consider what you hope to achieve from the session</li>
                <li>• Remember: it's okay to feel nervous - that's completely normal</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-3">
        <Button
          variant="default"
          onClick={onConfirm}
          className="flex-1"
          iconName="Check"
          iconPosition="left"
          iconSize={18}
        >
          Confirm Appointment
        </Button>
        
        <Button
          variant="outline"
          onClick={onEdit}
          iconName="Edit"
          iconPosition="left"
          iconSize={18}
        >
          Edit Details
        </Button>
        
        <Button
          variant="ghost"
          onClick={onCancel}
          className="text-muted-foreground hover:text-foreground"
        >
          Cancel
        </Button>
      </div>
    </div>
  );
};

export default BookingConfirmation;