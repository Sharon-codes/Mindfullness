import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const FilterPanel = ({ onFiltersChange, resultsCount = 0 }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [filters, setFilters] = useState({
    dateRange: '30d',
    demographic: 'all',
    academicPeriod: 'current',
    interventionType: 'all',
    riskLevel: 'all',
    department: 'all'
  });

  const filterOptions = {
    dateRange: [
      { value: '7d', label: 'Last 7 days' },
      { value: '30d', label: 'Last 30 days' },
      { value: '90d', label: 'Last 90 days' },
      { value: '6m', label: 'Last 6 months' },
      { value: '1y', label: 'Last year' },
      { value: 'custom', label: 'Custom range' }
    ],
    demographic: [
      { value: 'all', label: 'All Students' },
      { value: 'undergraduate', label: 'Undergraduate' },
      { value: 'graduate', label: 'Graduate' },
      { value: 'international', label: 'International' },
      { value: 'domestic', label: 'Domestic' }
    ],
    academicPeriod: [
      { value: 'current', label: 'Current Semester' },
      { value: 'previous', label: 'Previous Semester' },
      { value: 'academic_year', label: 'Academic Year' },
      { value: 'exam_period', label: 'Exam Periods' },
      { value: 'break_period', label: 'Break Periods' }
    ],
    interventionType: [
      { value: 'all', label: 'All Interventions' },
      { value: 'screening', label: 'Psychological Screening' },
      { value: 'counseling', label: 'Counseling Sessions' },
      { value: 'peer_support', label: 'Peer Support' },
      { value: 'crisis', label: 'Crisis Intervention' },
      { value: 'resources', label: 'Resource Access' }
    ],
    riskLevel: [
      { value: 'all', label: 'All Risk Levels' },
      { value: 'low', label: 'Low Risk' },
      { value: 'moderate', label: 'Moderate Risk' },
      { value: 'high', label: 'High Risk' },
      { value: 'crisis', label: 'Crisis Level' }
    ],
    department: [
      { value: 'all', label: 'All Departments' },
      { value: 'engineering', label: 'Engineering' },
      { value: 'business', label: 'Business' },
      { value: 'arts', label: 'Arts & Sciences' },
      { value: 'medicine', label: 'Medicine' },
      { value: 'education', label: 'Education' }
    ]
  };

  const handleFilterChange = (key, value) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    onFiltersChange(newFilters);
  };

  const clearAllFilters = () => {
    const defaultFilters = {
      dateRange: '30d',
      demographic: 'all',
      academicPeriod: 'current',
      interventionType: 'all',
      riskLevel: 'all',
      department: 'all'
    };
    setFilters(defaultFilters);
    onFiltersChange(defaultFilters);
  };

  const getActiveFiltersCount = () => {
    return Object.values(filters)?.filter(value => value !== 'all' && value !== 'current' && value !== '30d')?.length;
  };

  return (
    <div className="conversation-card bg-card p-6 mb-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <Icon name="Filter" size={20} color="var(--color-primary)" />
          <h3 className="font-heading font-medium text-lg text-foreground">
            Data Filters
          </h3>
          {getActiveFiltersCount() > 0 && (
            <span className="px-2 py-1 bg-primary/10 text-primary text-xs font-medium rounded-full">
              {getActiveFiltersCount()} active
            </span>
          )}
        </div>
        
        <div className="flex items-center space-x-2">
          <div className="text-sm text-muted-foreground">
            {resultsCount?.toLocaleString()} results
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsExpanded(!isExpanded)}
            iconName={isExpanded ? "ChevronUp" : "ChevronDown"}
            iconPosition="right"
            iconSize={16}
          >
            {isExpanded ? 'Collapse' : 'Expand'}
          </Button>
        </div>
      </div>
      {/* Quick Filters */}
      <div className="flex flex-wrap gap-2 mb-4">
        <div className="flex items-center space-x-2">
          <Icon name="Calendar" size={16} color="var(--color-muted-foreground)" />
          <div className="flex space-x-1">
            {filterOptions?.dateRange?.slice(0, 4)?.map((option) => (
              <Button
                key={option?.value}
                variant={filters?.dateRange === option?.value ? "default" : "ghost"}
                size="sm"
                onClick={() => handleFilterChange('dateRange', option?.value)}
              >
                {option?.label}
              </Button>
            ))}
          </div>
        </div>
      </div>
      {/* Expanded Filters */}
      {isExpanded && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-4 border-t border-border">
          {/* Date Range */}
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Date Range
            </label>
            <div className="space-y-2">
              {filterOptions?.dateRange?.map((option) => (
                <label key={option?.value} className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="radio"
                    name="dateRange"
                    value={option?.value}
                    checked={filters?.dateRange === option?.value}
                    onChange={(e) => handleFilterChange('dateRange', e?.target?.value)}
                    className="text-primary focus:ring-primary"
                  />
                  <span className="text-sm text-foreground">{option?.label}</span>
                </label>
              ))}
              {filters?.dateRange === 'custom' && (
                <div className="mt-2 space-y-2">
                  <Input
                    type="date"
                    label="Start Date"
                    className="text-sm"
                  />
                  <Input
                    type="date"
                    label="End Date"
                    className="text-sm"
                  />
                </div>
              )}
            </div>
          </div>

          {/* Demographics */}
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Student Demographics
            </label>
            <div className="space-y-2">
              {filterOptions?.demographic?.map((option) => (
                <label key={option?.value} className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="radio"
                    name="demographic"
                    value={option?.value}
                    checked={filters?.demographic === option?.value}
                    onChange={(e) => handleFilterChange('demographic', e?.target?.value)}
                    className="text-primary focus:ring-primary"
                  />
                  <span className="text-sm text-foreground">{option?.label}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Academic Period */}
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Academic Period
            </label>
            <div className="space-y-2">
              {filterOptions?.academicPeriod?.map((option) => (
                <label key={option?.value} className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="radio"
                    name="academicPeriod"
                    value={option?.value}
                    checked={filters?.academicPeriod === option?.value}
                    onChange={(e) => handleFilterChange('academicPeriod', e?.target?.value)}
                    className="text-primary focus:ring-primary"
                  />
                  <span className="text-sm text-foreground">{option?.label}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Intervention Type */}
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Intervention Type
            </label>
            <div className="space-y-2">
              {filterOptions?.interventionType?.map((option) => (
                <label key={option?.value} className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="radio"
                    name="interventionType"
                    value={option?.value}
                    checked={filters?.interventionType === option?.value}
                    onChange={(e) => handleFilterChange('interventionType', e?.target?.value)}
                    className="text-primary focus:ring-primary"
                  />
                  <span className="text-sm text-foreground">{option?.label}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Risk Level */}
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Risk Level
            </label>
            <div className="space-y-2">
              {filterOptions?.riskLevel?.map((option) => (
                <label key={option?.value} className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="radio"
                    name="riskLevel"
                    value={option?.value}
                    checked={filters?.riskLevel === option?.value}
                    onChange={(e) => handleFilterChange('riskLevel', e?.target?.value)}
                    className="text-primary focus:ring-primary"
                  />
                  <span className="text-sm text-foreground">{option?.label}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Department */}
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Department
            </label>
            <div className="space-y-2">
              {filterOptions?.department?.map((option) => (
                <label key={option?.value} className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="radio"
                    name="department"
                    value={option?.value}
                    checked={filters?.department === option?.value}
                    onChange={(e) => handleFilterChange('department', e?.target?.value)}
                    className="text-primary focus:ring-primary"
                  />
                  <span className="text-sm text-foreground">{option?.label}</span>
                </label>
              ))}
            </div>
          </div>
        </div>
      )}
      {/* Filter Actions */}
      <div className="flex items-center justify-between mt-6 pt-4 border-t border-border">
        <Button
          variant="ghost"
          size="sm"
          onClick={clearAllFilters}
          iconName="X"
          iconPosition="left"
          iconSize={16}
        >
          Clear All Filters
        </Button>
        
        <div className="flex items-center space-x-2">
          <Button
            variant="outline"
            size="sm"
            iconName="Download"
            iconPosition="left"
            iconSize={16}
          >
            Export Filtered Data
          </Button>
          <Button
            variant="default"
            size="sm"
            iconName="Search"
            iconPosition="left"
            iconSize={16}
          >
            Apply Filters
          </Button>
        </div>
      </div>
    </div>
  );
};

export default FilterPanel;