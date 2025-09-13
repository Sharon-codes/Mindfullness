import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const CampusHeatmap = () => {
  const [selectedTimeframe, setSelectedTimeframe] = useState('week');
  const [selectedMetric, setSelectedMetric] = useState('stress');

  const timeframes = [
    { value: 'day', label: 'Today' },
    { value: 'week', label: 'This Week' },
    { value: 'month', label: 'This Month' },
    { value: 'semester', label: 'Semester' }
  ];

  const metrics = [
    { value: 'stress', label: 'Stress Levels', color: 'bg-error' },
    { value: 'anxiety', label: 'Anxiety Levels', color: 'bg-warning' },
    { value: 'engagement', label: 'Resource Usage', color: 'bg-success' },
    { value: 'support', label: 'Support Requests', color: 'bg-primary' }
  ];

  const campusAreas = [
    { id: 1, name: "Library", intensity: 85, x: 25, y: 30, size: 'large' },
    { id: 2, name: "Dormitories", intensity: 72, x: 70, y: 20, size: 'large' },
    { id: 3, name: "Academic Buildings", intensity: 68, x: 45, y: 45, size: 'large' },
    { id: 4, name: "Student Center", intensity: 45, x: 60, y: 65, size: 'medium' },
    { id: 5, name: "Cafeteria", intensity: 38, x: 30, y: 70, size: 'medium' },
    { id: 6, name: "Recreation Center", intensity: 25, x: 80, y: 80, size: 'medium' },
    { id: 7, name: "Parking Areas", intensity: 15, x: 15, y: 85, size: 'small' }
  ];

  const getIntensityColor = (intensity) => {
    if (intensity >= 80) return 'bg-error/80';
    if (intensity >= 60) return 'bg-warning/80';
    if (intensity >= 40) return 'bg-accent/80';
    if (intensity >= 20) return 'bg-primary/80';
    return 'bg-success/80';
  };

  const getIntensitySize = (intensity, baseSize) => {
    const multiplier = intensity / 100;
    const sizes = {
      small: 8 + (multiplier * 4),
      medium: 12 + (multiplier * 6),
      large: 16 + (multiplier * 8)
    };
    return sizes?.[baseSize];
  };

  return (
    <div className="conversation-card bg-card p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="font-heading font-semibold text-xl text-foreground mb-2">
            Campus Mental Health Heatmap
          </h3>
          <p className="text-muted-foreground">
            Visualizing stress patterns across campus locations
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <Button
            variant="outline"
            size="sm"
            iconName="Download"
            iconPosition="left"
            iconSize={16}
          >
            Export
          </Button>
          <Button
            variant="outline"
            size="sm"
            iconName="RefreshCw"
            iconPosition="left"
            iconSize={16}
          >
            Refresh
          </Button>
        </div>
      </div>
      {/* Controls */}
      <div className="flex flex-wrap items-center gap-4 mb-6 p-4 bg-muted/50 rounded-soft">
        <div className="flex items-center space-x-2">
          <Icon name="Calendar" size={16} color="var(--color-muted-foreground)" />
          <span className="text-sm font-medium text-muted-foreground">Timeframe:</span>
          <div className="flex space-x-1">
            {timeframes?.map((timeframe) => (
              <Button
                key={timeframe?.value}
                variant={selectedTimeframe === timeframe?.value ? "default" : "ghost"}
                size="sm"
                onClick={() => setSelectedTimeframe(timeframe?.value)}
              >
                {timeframe?.label}
              </Button>
            ))}
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
          <Icon name="BarChart3" size={16} color="var(--color-muted-foreground)" />
          <span className="text-sm font-medium text-muted-foreground">Metric:</span>
          <div className="flex space-x-1">
            {metrics?.map((metric) => (
              <Button
                key={metric?.value}
                variant={selectedMetric === metric?.value ? "default" : "ghost"}
                size="sm"
                onClick={() => setSelectedMetric(metric?.value)}
              >
                {metric?.label}
              </Button>
            ))}
          </div>
        </div>
      </div>
      {/* Heatmap Visualization */}
      <div className="relative bg-muted/30 rounded-soft overflow-hidden" style={{ height: '400px' }}>
        {/* Campus Map Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-muted/20 to-muted/40">
          <svg className="w-full h-full opacity-20">
            <defs>
              <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
                <path d="M 20 0 L 0 0 0 20" fill="none" stroke="currentColor" strokeWidth="0.5"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>

        {/* Heat Points */}
        {campusAreas?.map((area) => (
          <div
            key={area?.id}
            className={`absolute transform -translate-x-1/2 -translate-y-1/2 rounded-full ${getIntensityColor(area?.intensity)} cursor-pointer transition-all duration-300 hover:scale-110`}
            style={{
              left: `${area?.x}%`,
              top: `${area?.y}%`,
              width: `${getIntensitySize(area?.intensity, area?.size)}px`,
              height: `${getIntensitySize(area?.intensity, area?.size)}px`,
            }}
            title={`${area?.name}: ${area?.intensity}% intensity`}
          >
            <div className="absolute inset-0 rounded-full animate-pulse opacity-50 bg-current"></div>
          </div>
        ))}

        {/* Area Labels */}
        {campusAreas?.map((area) => (
          <div
            key={`label-${area?.id}`}
            className="absolute transform -translate-x-1/2 pointer-events-none"
            style={{
              left: `${area?.x}%`,
              top: `${area?.y + 8}%`,
            }}
          >
            <div className="bg-card/90 backdrop-blur-sm px-2 py-1 rounded-minimal shadow-soft-1">
              <span className="text-xs font-medium text-foreground">{area?.name}</span>
              <div className="text-xs text-muted-foreground">{area?.intensity}%</div>
            </div>
          </div>
        ))}
      </div>
      {/* Legend */}
      <div className="mt-6 flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <span className="text-sm font-medium text-muted-foreground">Intensity Level:</span>
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 bg-success/80 rounded-full"></div>
            <span className="text-xs text-muted-foreground">Low (0-20%)</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 bg-primary/80 rounded-full"></div>
            <span className="text-xs text-muted-foreground">Moderate (20-40%)</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 bg-accent/80 rounded-full"></div>
            <span className="text-xs text-muted-foreground">Medium (40-60%)</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 bg-warning/80 rounded-full"></div>
            <span className="text-xs text-muted-foreground">High (60-80%)</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 bg-error/80 rounded-full"></div>
            <span className="text-xs text-muted-foreground">Critical (80%+)</span>
          </div>
        </div>
        
        <div className="text-sm text-muted-foreground">
          Last updated: {new Date()?.toLocaleString()}
        </div>
      </div>
    </div>
  );
};

export default CampusHeatmap;