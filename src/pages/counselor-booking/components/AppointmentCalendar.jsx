import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const AppointmentCalendar = ({ selectedDate, onDateSelect, availableSlots, onSlotSelect, selectedSlot }) => {
  const [currentMonth, setCurrentMonth] = useState(new Date());

  const monthNames = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  const getDaysInMonth = (date) => {
    const year = date?.getFullYear();
    const month = date?.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay?.getDate();
    const startingDayOfWeek = firstDay?.getDay();

    const days = [];
    
    // Add empty cells for days before the first day of the month
    for (let i = 0; i < startingDayOfWeek; i++) {
      days?.push(null);
    }
    
    // Add days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      days?.push(new Date(year, month, day));
    }
    
    return days;
  };

  const navigateMonth = (direction) => {
    const newMonth = new Date(currentMonth);
    newMonth?.setMonth(currentMonth?.getMonth() + direction);
    setCurrentMonth(newMonth);
  };

  const isDateAvailable = (date) => {
    if (!date) return false;
    const today = new Date();
    today?.setHours(0, 0, 0, 0);
    return date >= today;
  };

  const isDateSelected = (date) => {
    if (!date || !selectedDate) return false;
    return date?.toDateString() === selectedDate?.toDateString();
  };

  const formatTimeSlot = (slot) => {
    const start = new Date(`2000-01-01T${slot.startTime}`);
    const end = new Date(`2000-01-01T${slot.endTime}`);
    return `${start?.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true })} - ${end?.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true })}`;
  };

  const days = getDaysInMonth(currentMonth);

  return (
    <div className="conversation-card">
      <div className="mb-6">
        <h3 className="font-heading font-semibold text-lg text-foreground mb-2">
          Select Appointment Date & Time
        </h3>
        <p className="text-sm text-muted-foreground font-caption">
          Choose your preferred date and time slot for the counseling session
        </p>
      </div>
      {/* Calendar Header */}
      <div className="flex items-center justify-between mb-4">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => navigateMonth(-1)}
          iconName="ChevronLeft"
          iconSize={20}
        />
        <h4 className="font-heading font-semibold text-lg text-foreground">
          {monthNames?.[currentMonth?.getMonth()]} {currentMonth?.getFullYear()}
        </h4>
        <Button
          variant="ghost"
          size="icon"
          onClick={() => navigateMonth(1)}
          iconName="ChevronRight"
          iconSize={20}
        />
      </div>
      {/* Days of Week Header */}
      <div className="grid grid-cols-7 gap-1 mb-2">
        {daysOfWeek?.map((day) => (
          <div key={day} className="p-2 text-center text-sm font-medium text-muted-foreground">
            {day}
          </div>
        ))}
      </div>
      {/* Calendar Grid */}
      <div className="grid grid-cols-7 gap-1 mb-6">
        {days?.map((date, index) => (
          <button
            key={index}
            onClick={() => date && isDateAvailable(date) && onDateSelect(date)}
            disabled={!date || !isDateAvailable(date)}
            className={`
              p-2 text-sm rounded-soft transition-gentle h-10 w-10
              ${!date ? 'invisible' : ''}
              ${!isDateAvailable(date) ? 'text-muted-foreground cursor-not-allowed' : 'hover:bg-muted cursor-pointer'}
              ${isDateSelected(date) ? 'bg-primary text-primary-foreground' : 'text-foreground'}
            `}
          >
            {date?.getDate()}
          </button>
        ))}
      </div>
      {/* Time Slots */}
      {selectedDate && (
        <div>
          <h4 className="font-heading font-medium text-foreground mb-3">
            Available Time Slots - {selectedDate?.toLocaleDateString('en-US', { 
              weekday: 'long', 
              year: 'numeric', 
              month: 'long', 
              day: 'numeric' 
            })}
          </h4>
          
          {availableSlots?.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {availableSlots?.map((slot, index) => (
                <button
                  key={index}
                  onClick={() => onSlotSelect(slot)}
                  className={`
                    p-3 rounded-soft border transition-gentle text-left
                    ${selectedSlot?.id === slot?.id 
                      ? 'border-primary bg-primary/10 text-primary' :'border-border hover:border-primary/50 hover:bg-muted'
                    }
                  `}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-medium text-sm">
                        {formatTimeSlot(slot)}
                      </div>
                      <div className="text-xs text-muted-foreground mt-1">
                        {slot?.type} • {slot?.duration} min
                      </div>
                    </div>
                    {selectedSlot?.id === slot?.id && (
                      <Icon name="Check" size={16} color="var(--color-primary)" />
                    )}
                  </div>
                </button>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <Icon name="Calendar" size={48} color="var(--color-muted-foreground)" className="mx-auto mb-3" />
              <p className="text-muted-foreground font-caption">
                No available slots for this date. Please select another date.
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default AppointmentCalendar;