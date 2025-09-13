import React from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const UpcomingAppointments = ({ appointments }) => {
  const navigate = useNavigate();

  const formatAppointmentDate = (dateString) => {
    const date = new Date(dateString);
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow?.setDate(tomorrow?.getDate() + 1);

    if (date?.toDateString() === today?.toDateString()) {
      return `Today, ${date?.toLocaleTimeString('en-US', { 
        hour: 'numeric', 
        minute: '2-digit', 
        hour12: true 
      })}`;
    } else if (date?.toDateString() === tomorrow?.toDateString()) {
      return `Tomorrow, ${date?.toLocaleTimeString('en-US', { 
        hour: 'numeric', 
        minute: '2-digit', 
        hour12: true 
      })}`;
    } else {
      return date?.toLocaleDateString('en-US', { 
        weekday: 'short',
        month: 'short', 
        day: 'numeric',
        hour: 'numeric',
        minute: '2-digit',
        hour12: true
      });
    }
  };

  const getAppointmentStatus = (appointment) => {
    const now = new Date();
    const appointmentTime = new Date(appointment.dateTime);
    const timeDiff = appointmentTime - now;
    const hoursDiff = timeDiff / (1000 * 60 * 60);

    if (hoursDiff < 1 && hoursDiff > 0) {
      return { status: 'starting-soon', color: 'bg-warning/10 text-warning', text: 'Starting Soon' };
    } else if (hoursDiff < 24 && hoursDiff > 0) {
      return { status: 'today', color: 'bg-primary/10 text-primary', text: 'Today' };
    } else {
      return { status: 'scheduled', color: 'bg-success/10 text-success', text: 'Scheduled' };
    }
  };

  const handleBookAppointment = () => {
    navigate('/counselor-booking');
  };

  return (
    <div className="conversation-card">
      <div className="flex items-center justify-between mb-6">
        <h2 className="font-heading text-xl font-semibold text-foreground">
          Upcoming Sessions
        </h2>
        <Button
          variant="outline"
          size="sm"
          onClick={handleBookAppointment}
          iconName="Plus"
          iconPosition="left"
          iconSize={14}
        >
          Book Session
        </Button>
      </div>
      <div className="space-y-4">
        {appointments?.length === 0 ? (
          <div className="text-center py-8">
            <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
              <Icon name="Calendar" size={24} color="var(--color-muted-foreground)" />
            </div>
            <p className="text-muted-foreground font-caption mb-4">
              No upcoming appointments scheduled
            </p>
            <Button
              variant="default"
              onClick={handleBookAppointment}
              iconName="Calendar"
              iconPosition="left"
              iconSize={16}
            >
              Schedule Your First Session
            </Button>
          </div>
        ) : (
          appointments?.map((appointment) => {
            const statusInfo = getAppointmentStatus(appointment);
            
            return (
              <div
                key={appointment?.id}
                className="flex items-start space-x-4 p-4 rounded-soft border border-border hover:bg-muted/50 transition-gentle"
              >
                <div className="p-2 rounded-soft bg-primary/10 text-primary">
                  <Icon name="UserCheck" size={16} color="currentColor" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h4 className="font-medium text-sm text-foreground mb-1">
                        {appointment?.type} Session
                      </h4>
                      <p className="text-xs text-muted-foreground font-caption">
                        with {appointment?.counselorName}
                      </p>
                    </div>
                    <span className={`text-xs px-2 py-1 rounded-full ${statusInfo?.color}`}>
                      {statusInfo?.text}
                    </span>
                  </div>
                  
                  <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                    <div className="flex items-center space-x-1">
                      <Icon name="Clock" size={12} color="currentColor" />
                      <span>{formatAppointmentDate(appointment?.dateTime)}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Icon name="MapPin" size={12} color="currentColor" />
                      <span>{appointment?.location}</span>
                    </div>
                  </div>
                  
                  {appointment?.notes && (
                    <p className="text-xs text-muted-foreground mt-2 font-caption">
                      Note: {appointment?.notes}
                    </p>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default UpcomingAppointments;