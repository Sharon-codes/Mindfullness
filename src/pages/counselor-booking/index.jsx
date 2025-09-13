import React, { useState, useEffect } from 'react';
import { apiGet, apiPost } from '../../utils/api';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/ui/Header';
import Sidebar from '../../components/ui/Sidebar';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import CounselorCard from './components/CounselorCard';
import EmptyState from '../../components/ui/EmptyState';
import AppointmentCalendar from './components/AppointmentCalendar';
import BookingFilters from './components/BookingFilters';
import BookingConfirmation from './components/BookingConfirmation';
import EmergencySupport from './components/EmergencySupport';

const CounselorBooking = () => {
  // No admin sidebar here; keep layout calm
  const [currentStep, setCurrentStep] = useState('browse'); // browse, calendar, confirm, success
  const [selectedCounselor, setSelectedCounselor] = useState(null);
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [filters, setFilters] = useState({
    language: '',
    specialization: '',
    appointmentType: '',
    availability: ''
  });
  const [filteredCounselors, setFilteredCounselors] = useState([]);
  const navigate = useNavigate();

  const [counselors, setCounselors] = useState([]);

  // Mock available time slots based on selected date
  const getAvailableSlots = (date, counselorId) => {
    const slots = [
      { id: 1, startTime: "09:00", endTime: "09:50", type: "Individual Session", duration: 50 },
      { id: 2, startTime: "10:00", endTime: "10:50", type: "Individual Session", duration: 50 },
      { id: 3, startTime: "11:00", endTime: "11:30", type: "Brief Consultation", duration: 30 },
      { id: 4, startTime: "14:00", endTime: "14:50", type: "Individual Session", duration: 50 },
      { id: 5, startTime: "15:00", endTime: "15:50", type: "Individual Session", duration: 50 },
      { id: 6, startTime: "16:00", endTime: "17:00", type: "Group Session", duration: 60 }
    ];
    
    // Filter out some slots randomly to simulate real availability
    return slots?.filter(() => Math.random() > 0.3);
  };

  const [availableSlots, setAvailableSlots] = useState([]);

  useEffect(() => {
    apiGet('/api/counselors')
      .then(setCounselors)
      .catch(() => setCounselors([]));
  }, []);

  useEffect(() => {
    // Apply filters to counselors
    let filtered = counselors;

    if (filters?.language) {
      filtered = filtered?.filter(counselor => 
        counselor?.languages?.some(lang => 
          lang?.toLowerCase()?.includes(filters?.language?.toLowerCase())
        )
      );
    }

    if (filters?.specialization) {
      const specMap = {
        'anxiety-depression': 'Anxiety',
        'academic-stress': 'Academic Stress',
        'relationship-issues': 'Relationships',
        'crisis-intervention': 'Crisis',
        'trauma-ptsd': 'Trauma',
        'eating-disorders': 'Eating Disorders',
        'substance-abuse': 'Substance Abuse',
        'career-counseling': 'Career'
      };
      const specName = specMap?.[filters?.specialization];
      if (specName) {
        filtered = filtered?.filter(counselor =>
          counselor?.specializations?.some(s => s.includes(specName))
        );
      }
    }

    setFilteredCounselors(filtered);
  }, [filters, counselors]);

  useEffect(() => {
    if (selectedDate && selectedCounselor) {
      const dateStr = selectedDate?.toISOString()?.slice(0,10);
      apiGet(`/api/counselors/${selectedCounselor?.id}/slots?date=${dateStr}`)
        .then(setAvailableSlots)
        .catch(() => setAvailableSlots([]));
    }
  }, [selectedDate, selectedCounselor]);

  const handleFilterChange = (filterType, value) => {
    setFilters(prev => ({
      ...prev,
      [filterType]: value
    }));
  };

  const handleClearFilters = () => {
    setFilters({
      language: '',
      specialization: '',
      appointmentType: '',
      availability: ''
    });
  };

  const handleBookAppointment = (counselor) => {
    setSelectedCounselor(counselor);
    setCurrentStep('calendar');
  };

  const handleDateSelect = (date) => {
    setSelectedDate(date);
    setSelectedSlot(null);
  };

  const handleSlotSelect = (slot) => {
    setSelectedSlot(slot);
  };

  const handleProceedToConfirmation = () => {
    if (selectedDate && selectedSlot) {
      setCurrentStep('confirm');
    }
  };

  const handleConfirmAppointment = async () => {
    try {
      const user = JSON.parse(sessionStorage.getItem('anon_user') || '{}');
      await apiPost('/api/bookings', {
        userId: user?.id,
        counselorId: selectedCounselor?.id,
        date: selectedDate?.toISOString()?.slice(0,10),
        slotId: selectedSlot?.id || `${selectedCounselor?.id}_${selectedDate?.toISOString()?.slice(0,10)}_${selectedSlot?.startTime}`
      });
      setCurrentStep('success');
    } catch (e) {
      console.error(e);
      alert('Failed to book. Please try again.');
    }
  };

  const handleEditAppointment = () => {
    setCurrentStep('calendar');
  };

  const handleCancelBooking = () => {
    setCurrentStep('browse');
    setSelectedCounselor(null);
    setSelectedDate(null);
    setSelectedSlot(null);
  };

  const handleBackToBrowse = () => {
    setCurrentStep('browse');
    setSelectedCounselor(null);
    setSelectedDate(null);
    setSelectedSlot(null);
  };

  const handleBookAnother = () => {
    setCurrentStep('browse');
    setSelectedCounselor(null);
    setSelectedDate(null);
    setSelectedSlot(null);
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 'browse':
        return (
          <div className="space-y-6">
            <BookingFilters
              filters={filters}
              onFilterChange={handleFilterChange}
              onClearFilters={handleClearFilters}
            />
            <div className="conversation-card">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="font-heading font-semibold text-lg text-foreground">
                    Available Counselors
                  </h3>
                  <p className="text-sm text-muted-foreground font-caption">
                    {filteredCounselors?.length} counselors match your preferences
                  </p>
                </div>
              </div>

              {filteredCounselors?.length > 0 ? (
                <div className="space-y-4">
                  {filteredCounselors?.map((counselor) => (
                    <CounselorCard
                      key={counselor?.id}
                      counselor={counselor}
                      onBookAppointment={handleBookAppointment}
                      selectedSlot={selectedSlot}
                    />
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <Icon name="Search" size={48} color="var(--color-muted-foreground)" className="mx-auto mb-4" />
                  <h4 className="font-heading font-medium text-foreground mb-2">
                    No counselors found
                  </h4>
                  <p className="text-muted-foreground font-caption mb-4">
                    Try adjusting your filters to see more options
                  </p>
                  <Button
                    variant="outline"
                    onClick={handleClearFilters}
                    iconName="RotateCcw"
                    iconPosition="left"
                    iconSize={16}
                  >
                    Clear Filters
                  </Button>
                </div>
              )}
            </div>
          </div>
        );

      case 'calendar':
        return (
          <div className="space-y-6">
            <div className="flex items-center space-x-4 mb-6">
              <Button
                variant="ghost"
                onClick={handleBackToBrowse}
                iconName="ArrowLeft"
                iconPosition="left"
                iconSize={18}
              >
                Back to Counselors
              </Button>
              <div className="flex-1">
                <h2 className="font-heading font-semibold text-xl text-foreground">
                  Book with {selectedCounselor?.name}
                </h2>
                <p className="text-sm text-muted-foreground font-caption">
                  {selectedCounselor?.specializations?.[0]} • {selectedCounselor?.location}
                </p>
              </div>
            </div>
            <AppointmentCalendar
              selectedDate={selectedDate}
              onDateSelect={handleDateSelect}
              availableSlots={availableSlots}
              onSlotSelect={handleSlotSelect}
              selectedSlot={selectedSlot}
            />
            {selectedDate && selectedSlot && (
              <div className="flex justify-end">
                <Button
                  variant="default"
                  onClick={handleProceedToConfirmation}
                  iconName="ArrowRight"
                  iconPosition="right"
                  iconSize={18}
                >
                  Proceed to Confirmation
                </Button>
              </div>
            )}
          </div>
        );

      case 'confirm':
        return (
          <div className="space-y-6">
            <div className="flex items-center space-x-4 mb-6">
              <Button
                variant="ghost"
                onClick={() => setCurrentStep('calendar')}
                iconName="ArrowLeft"
                iconPosition="left"
                iconSize={18}
              >
                Back to Calendar
              </Button>
              <h2 className="font-heading font-semibold text-xl text-foreground">
                Confirm Appointment
              </h2>
            </div>

            <BookingConfirmation
              appointment={{
                counselor: selectedCounselor,
                date: selectedDate,
                timeSlot: selectedSlot
              }}
              onConfirm={handleConfirmAppointment}
              onCancel={handleCancelBooking}
              onEdit={handleEditAppointment}
            />
          </div>
        );

      case 'success':
        return (
          <div className="max-w-2xl mx-auto">
            <div className="conversation-card text-center">
              <div className="w-20 h-20 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Icon name="CheckCircle" size={40} color="var(--color-success)" />
              </div>
              
              <h2 className="font-heading font-semibold text-2xl text-foreground mb-4">
                Appointment Confirmed!
              </h2>
              
              <p className="text-muted-foreground font-caption mb-6">
                Your appointment has been successfully booked. You'll receive a confirmation 
                message with all the details and preparation resources.
              </p>

              <div className="bg-muted/30 rounded-soft p-4 mb-6">
                <div className="flex items-center justify-center space-x-4 text-sm">
                  <div className="flex items-center space-x-2">
                    <Icon name="Calendar" size={16} color="var(--color-primary)" />
                    <span>{selectedDate?.toLocaleDateString()}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Icon name="Clock" size={16} color="var(--color-primary)" />
                    <span>{selectedSlot?.startTime}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Icon name="User" size={16} color="var(--color-primary)" />
                    <span>{selectedCounselor?.name}</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <Button
                  variant="default"
                  onClick={() => navigate('/student-dashboard')}
                  className="flex-1"
                  iconName="Home"
                  iconPosition="left"
                  iconSize={18}
                >
                  Go to Dashboard
                </Button>
                
                <Button
                  variant="outline"
                  onClick={handleBookAnother}
                  iconName="Plus"
                  iconPosition="left"
                  iconSize={18}
                >
                  Book Another
                </Button>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-16">
        <div className="container mx-auto px-4 py-8 max-w-6xl">
          {/* Page Header */}
          <div className="mb-8">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-12 h-12 bg-primary/10 rounded-gentle flex items-center justify-center">
                <Icon name="Calendar" size={24} color="var(--color-primary)" />
              </div>
              <div>
                <h1 className="font-heading font-bold text-3xl text-foreground">
                  Counselor Booking
                </h1>
                <p className="text-muted-foreground font-caption">
                  Schedule confidential appointments with mental health professionals
                </p>
              </div>
            </div>

            {/* Progress Indicator */}
            {currentStep !== 'browse' && (
              <div className="flex items-center space-x-2 mb-6">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-medium ${
                  ['calendar', 'confirm', 'success']?.includes(currentStep) 
                    ? 'bg-primary text-primary-foreground' :'bg-muted text-muted-foreground'
                }`}>
                  1
                </div>
                <div className={`h-0.5 w-12 ${
                  ['confirm', 'success']?.includes(currentStep) ? 'bg-primary' : 'bg-muted'
                }`} />
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-medium ${
                  ['confirm', 'success']?.includes(currentStep) 
                    ? 'bg-primary text-primary-foreground' :'bg-muted text-muted-foreground'
                }`}>
                  2
                </div>
                <div className={`h-0.5 w-12 ${
                  currentStep === 'success' ? 'bg-primary' : 'bg-muted'
                }`} />
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-medium ${
                  currentStep === 'success' ?'bg-primary text-primary-foreground' :'bg-muted text-muted-foreground'
                }`}>
                  3
                </div>
              </div>
            )}
          </div>

          {/* Emergency Support */}
          <div className="mb-8">
            <EmergencySupport />
          </div>

          {/* Main Content - 2 column when browsing; focused flows otherwise */}
          {currentStep === 'browse' ? (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-1">
                <BookingFilters
                  filters={filters}
                  onFilterChange={handleFilterChange}
                  onClearFilters={handleClearFilters}
                />
              </div>
              <div className="lg:col-span-2">
                <div className="conversation-card">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h3 className="font-heading font-semibold text-lg text-foreground">Available Counselors</h3>
                      <p className="text-sm text-muted-foreground font-caption">{filteredCounselors?.length} counselors match your preferences</p>
                    </div>
                  </div>
                  {filteredCounselors?.length > 0 ? (
                    <div className="space-y-4">
                      {filteredCounselors?.map((counselor) => (
                        <CounselorCard
                          key={counselor?.id}
                          counselor={counselor}
                          onBookAppointment={handleBookAppointment}
                          selectedSlot={selectedSlot}
                        />
                      ))}
                    </div>
                  ) : (
                    <EmptyState
                      iconName="Search"
                      title="No counselors found"
                      description="Try adjusting your filters to see more options"
                      actionLabel="Clear Filters"
                      onAction={handleClearFilters}
                      actionIcon="RotateCcw"
                    />
                  )}
                </div>
              </div>
            </div>
          ) : (
            renderStepContent()
          )}
        </div>
      </main>
    </div>
  );
};

export default CounselorBooking;