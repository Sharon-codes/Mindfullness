import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const ExportReports = () => {
  const [selectedReports, setSelectedReports] = useState([]);
  const [exportFormat, setExportFormat] = useState('pdf');
  const [dateRange, setDateRange] = useState('30d');
  const [isExporting, setIsExporting] = useState(false);

  const reportTypes = [
    {
      id: 'mental_health_overview',
      name: 'Mental Health Overview',
      description: 'Comprehensive campus mental health statistics and trends',
      icon: 'Brain',
      estimatedSize: '2.5 MB',
      lastGenerated: '2025-01-10'
    },
    {
      id: 'intervention_effectiveness',
      name: 'Intervention Effectiveness',
      description: 'Analysis of intervention outcomes and success rates',
      icon: 'TrendingUp',
      estimatedSize: '1.8 MB',
      lastGenerated: '2025-01-09'
    },
    {
      id: 'resource_utilization',
      name: 'Resource Utilization',
      description: 'Usage patterns of mental health resources and services',
      icon: 'BarChart3',
      estimatedSize: '3.2 MB',
      lastGenerated: '2025-01-11'
    },
    {
      id: 'crisis_response',
      name: 'Crisis Response Analysis',
      description: 'Emergency intervention patterns and response times',
      icon: 'AlertTriangle',
      estimatedSize: '1.2 MB',
      lastGenerated: '2025-01-08'
    },
    {
      id: 'demographic_insights',
      name: 'Demographic Insights',
      description: 'Mental health patterns across student demographics',
      icon: 'Users',
      estimatedSize: '2.1 MB',
      lastGenerated: '2025-01-10'
    },
    {
      id: 'counselor_workload',
      name: 'Counselor Workload Report',
      description: 'Staff utilization and capacity analysis',
      icon: 'UserCheck',
      estimatedSize: '1.5 MB',
      lastGenerated: '2025-01-09'
    }
  ];

  const exportFormats = [
    { value: 'pdf', label: 'PDF Report', icon: 'FileText' },
    { value: 'excel', label: 'Excel Spreadsheet', icon: 'Table' },
    { value: 'csv', label: 'CSV Data', icon: 'Database' },
    { value: 'json', label: 'JSON Data', icon: 'Code' }
  ];

  const dateRanges = [
    { value: '7d', label: 'Last 7 days' },
    { value: '30d', label: 'Last 30 days' },
    { value: '90d', label: 'Last 90 days' },
    { value: '6m', label: 'Last 6 months' },
    { value: '1y', label: 'Last year' },
    { value: 'custom', label: 'Custom range' }
  ];

  const handleReportToggle = (reportId) => {
    setSelectedReports(prev => 
      prev?.includes(reportId) 
        ? prev?.filter(id => id !== reportId)
        : [...prev, reportId]
    );
  };

  const handleSelectAll = () => {
    if (selectedReports?.length === reportTypes?.length) {
      setSelectedReports([]);
    } else {
      setSelectedReports(reportTypes?.map(report => report?.id));
    }
  };

  const handleExport = async () => {
    if (selectedReports?.length === 0) return;
    
    setIsExporting(true);
    
    // Simulate export process
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    setIsExporting(false);
    
    // In a real app, this would trigger the actual export
    console.log('Exporting reports:', {
      reports: selectedReports,
      format: exportFormat,
      dateRange: dateRange
    });
  };

  const getTotalSize = () => {
    return selectedReports?.reduce((total, reportId) => {
      const report = reportTypes?.find(r => r?.id === reportId);
      return total + parseFloat(report?.estimatedSize || '0');
    }, 0)?.toFixed(1);
  };

  return (
    <div className="conversation-card bg-card p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="font-heading font-semibold text-xl text-foreground mb-2">
            Export Reports
          </h3>
          <p className="text-muted-foreground">
            Generate and download institutional mental health reports
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <Button
            variant="outline"
            size="sm"
            iconName="History"
            iconPosition="left"
            iconSize={16}
          >
            Export History
          </Button>
          <Button
            variant="outline"
            size="sm"
            iconName="Settings"
            iconPosition="left"
            iconSize={16}
          >
            Configure
          </Button>
        </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Report Selection */}
        <div className="lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h4 className="font-medium text-foreground">Select Reports</h4>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleSelectAll}
              iconName={selectedReports?.length === reportTypes?.length ? "Square" : "CheckSquare"}
              iconPosition="left"
              iconSize={16}
            >
              {selectedReports?.length === reportTypes?.length ? 'Deselect All' : 'Select All'}
            </Button>
          </div>

          <div className="space-y-3">
            {reportTypes?.map((report) => (
              <div
                key={report?.id}
                className={`p-4 rounded-soft border-2 cursor-pointer transition-all duration-200 ${
                  selectedReports?.includes(report?.id)
                    ? 'border-primary bg-primary/5' :'border-border hover:border-primary/50 hover:bg-muted/30'
                }`}
                onClick={() => handleReportToggle(report?.id)}
              >
                <div className="flex items-start space-x-3">
                  <div className={`p-2 rounded-soft ${
                    selectedReports?.includes(report?.id) 
                      ? 'bg-primary text-primary-foreground' 
                      : 'bg-muted text-muted-foreground'
                  }`}>
                    <Icon name={report?.icon} size={20} color="currentColor" />
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <h5 className="font-medium text-foreground">{report?.name}</h5>
                      <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                        <span>{report?.estimatedSize}</span>
                        <Icon name="Download" size={12} color="currentColor" />
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground mb-2">{report?.description}</p>
                    <div className="text-xs text-muted-foreground">
                      Last generated: {new Date(report.lastGenerated)?.toLocaleDateString()}
                    </div>
                  </div>
                  
                  <div className={`w-5 h-5 rounded border-2 flex items-center justify-center ${
                    selectedReports?.includes(report?.id)
                      ? 'border-primary bg-primary' :'border-border bg-background'
                  }`}>
                    {selectedReports?.includes(report?.id) && (
                      <Icon name="Check" size={12} color="white" />
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Export Configuration */}
        <div className="space-y-6">
          {/* Export Format */}
          <div>
            <h4 className="font-medium text-foreground mb-3">Export Format</h4>
            <div className="space-y-2">
              {exportFormats?.map((format) => (
                <label key={format?.value} className="flex items-center space-x-3 cursor-pointer p-2 rounded-minimal hover:bg-muted/50">
                  <input
                    type="radio"
                    name="exportFormat"
                    value={format?.value}
                    checked={exportFormat === format?.value}
                    onChange={(e) => setExportFormat(e?.target?.value)}
                    className="text-primary focus:ring-primary"
                  />
                  <Icon name={format?.icon} size={16} color="var(--color-muted-foreground)" />
                  <span className="text-sm text-foreground">{format?.label}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Date Range */}
          <div>
            <h4 className="font-medium text-foreground mb-3">Date Range</h4>
            <div className="space-y-2">
              {dateRanges?.map((range) => (
                <label key={range?.value} className="flex items-center space-x-3 cursor-pointer p-2 rounded-minimal hover:bg-muted/50">
                  <input
                    type="radio"
                    name="dateRange"
                    value={range?.value}
                    checked={dateRange === range?.value}
                    onChange={(e) => setDateRange(e?.target?.value)}
                    className="text-primary focus:ring-primary"
                  />
                  <span className="text-sm text-foreground">{range?.label}</span>
                </label>
              ))}
            </div>
            
            {dateRange === 'custom' && (
              <div className="mt-3 space-y-2">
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

          {/* Export Summary */}
          <div className="conversation-card bg-muted/30 p-4">
            <h5 className="font-medium text-foreground mb-3">Export Summary</h5>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Selected Reports:</span>
                <span className="font-medium text-foreground">{selectedReports?.length}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Estimated Size:</span>
                <span className="font-medium text-foreground">{getTotalSize()} MB</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Format:</span>
                <span className="font-medium text-foreground">{exportFormat?.toUpperCase()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Date Range:</span>
                <span className="font-medium text-foreground">
                  {dateRanges?.find(r => r?.value === dateRange)?.label}
                </span>
              </div>
            </div>
          </div>

          {/* Export Button */}
          <Button
            variant="default"
            size="lg"
            onClick={handleExport}
            disabled={selectedReports?.length === 0 || isExporting}
            loading={isExporting}
            iconName="Download"
            iconPosition="left"
            iconSize={20}
            className="w-full"
          >
            {isExporting ? 'Generating Reports...' : 'Export Selected Reports'}
          </Button>

          {/* Privacy Notice */}
          <div className="p-3 bg-muted/50 rounded-soft">
            <div className="flex items-start space-x-2">
              <Icon name="Shield" size={16} color="var(--color-primary)" />
              <div>
                <p className="text-xs text-muted-foreground">
                  All exported data maintains student anonymity and complies with privacy regulations. 
                  Individual student information is never included in institutional reports.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExportReports;