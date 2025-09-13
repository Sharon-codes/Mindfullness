import React from 'react';
import Select from '../../../components/ui/Select';
import Button from '../../../components/ui/Button';

const BookingFilters = ({ filters, onFilterChange, onClearFilters }) => {
  const languageOptions = [
    { value: 'english', label: 'English' },
    { value: 'hindi', label: 'Hindi' },
    { value: 'tamil', label: 'Tamil' },
    { value: 'telugu', label: 'Telugu' },
    { value: 'bengali', label: 'Bengali' },
    { value: 'marathi', label: 'Marathi' },
    { value: 'gujarati', label: 'Gujarati' },
    { value: 'kannada', label: 'Kannada' },
    { value: 'malayalam', label: 'Malayalam' },
    { value: 'punjabi', label: 'Punjabi' }
  ];

  const specializationOptions = [
    { value: 'anxiety-depression', label: 'Anxiety & Depression' },
    { value: 'academic-stress', label: 'Academic Stress' },
    { value: 'relationship-issues', label: 'Relationship Issues' },
    { value: 'crisis-intervention', label: 'Crisis Intervention' },
    { value: 'trauma-ptsd', label: 'Trauma & PTSD' },
    { value: 'eating-disorders', label: 'Eating Disorders' },
    { value: 'substance-abuse', label: 'Substance Abuse' },
    { value: 'career-counseling', label: 'Career Counseling' }
  ];

  const appointmentTypeOptions = [
    { value: 'individual', label: 'Individual Session' },
    { value: 'group', label: 'Group Session' },
    { value: 'crisis', label: 'Crisis Intervention' },
    { value: 'consultation', label: 'Brief Consultation' }
  ];

  const availabilityOptions = [
    { value: 'today', label: 'Today' },
    { value: 'tomorrow', label: 'Tomorrow' },
    { value: 'this-week', label: 'This Week' },
    { value: 'next-week', label: 'Next Week' },
    { value: 'flexible', label: 'Flexible' }
  ];

  const hasActiveFilters = Object.values(filters)?.some(value => value && value?.length > 0);

  return (
    <div className="conversation-card">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-heading font-semibold text-lg text-foreground">
          Filter Counselors
        </h3>
        {hasActiveFilters && (
          <Button
            variant="ghost"
            size="sm"
            onClick={onClearFilters}
            className="text-muted-foreground hover:text-foreground"
          >
            Clear All
          </Button>
        )}
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Select
          label="Preferred Language"
          placeholder="Select language"
          options={languageOptions}
          value={filters?.language}
          onChange={(value) => onFilterChange('language', value)}
          searchable
          clearable
          className="mb-0"
        />

        <Select
          label="Specialization"
          placeholder="Select specialization"
          options={specializationOptions}
          value={filters?.specialization}
          onChange={(value) => onFilterChange('specialization', value)}
          searchable
          clearable
          className="mb-0"
        />

        <Select
          label="Appointment Type"
          placeholder="Select type"
          options={appointmentTypeOptions}
          value={filters?.appointmentType}
          onChange={(value) => onFilterChange('appointmentType', value)}
          clearable
          className="mb-0"
        />

        <Select
          label="Availability"
          placeholder="Select availability"
          options={availabilityOptions}
          value={filters?.availability}
          onChange={(value) => onFilterChange('availability', value)}
          clearable
          className="mb-0"
        />
      </div>
      <div className="mt-4 p-3 bg-muted/50 rounded-soft">
        <p className="text-xs text-muted-foreground font-caption">
          <strong>Privacy Note:</strong> All counselor selections and appointments remain completely anonymous. 
          Your identity is protected throughout the booking process.
        </p>
      </div>
    </div>
  );
};

export default BookingFilters;