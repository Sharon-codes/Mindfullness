import React, { useState, useEffect } from 'react';
import Header from '../../components/ui/Header';
import Sidebar from '../../components/ui/Sidebar';
import PageHeader from '../../components/layout/PageHeader';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import MetricsCard from './components/MetricsCard';
import CampusHeatmap from './components/CampusHeatmap';
import TrendChart from './components/TrendChart';
import FilterPanel from './components/FilterPanel';
import InterventionRecommendations from './components/InterventionRecommendations';
import ExportReports from './components/ExportReports';

const AdminAnalyticsDashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [filters, setFilters] = useState({});
  const [resultsCount, setResultsCount] = useState(15847);

  // Mock data for charts
  const moodTrendData = [
    { name: 'Jan', value: 65, anxiety: 45, stress: 55 },
    { name: 'Feb', value: 72, anxiety: 48, stress: 52 },
    { name: 'Mar', value: 58, anxiety: 62, stress: 68 },
    { name: 'Apr', value: 45, anxiety: 75, stress: 82 },
    { name: 'May', value: 78, anxiety: 35, stress: 28 },
    { name: 'Jun', value: 85, anxiety: 25, stress: 22 },
    { name: 'Jul', value: 82, anxiety: 28, stress: 25 }
  ];

  const screeningScoreData = [
    { name: 'Minimal', value: 45 },
    { name: 'Mild', value: 32 },
    { name: 'Moderate', value: 18 },
    { name: 'Severe', value: 5 }
  ];

  const resourceUtilizationData = [
    { name: 'Counseling', value: 85 },
    { name: 'Peer Support', value: 62 },
    { name: 'Resources', value: 78 },
    { name: 'Screening', value: 91 },
    { name: 'Crisis Support', value: 34 }
  ];

  const metricsData = [
    {
      title: 'Active Students',
      value: '15,847',
      change: '+12.5%',
      changeType: 'positive',
      icon: 'Users',
      description: 'Students using platform'
    },
    {
      title: 'Avg. Mood Score',
      value: '7.2/10',
      change: '+0.8',
      changeType: 'positive',
      icon: 'Heart',
      description: 'Campus mood average'
    },
    {
      title: 'Crisis Interventions',
      value: '23',
      change: '-15.2%',
      changeType: 'positive',
      icon: 'AlertTriangle',
      description: 'Emergency responses'
    },
    {
      title: 'Counselor Utilization',
      value: '87%',
      change: '+5.3%',
      changeType: 'negative',
      icon: 'UserCheck',
      description: 'Staff capacity usage'
    },
    {
      title: 'Resource Engagement',
      value: '68%',
      change: '+18.7%',
      changeType: 'positive',
      icon: 'BookOpen',
      description: 'Content interaction rate'
    },
    {
      title: 'Peer Support Sessions',
      value: '1,245',
      change: '+22.1%',
      changeType: 'positive',
      icon: 'MessageCircle',
      description: 'Community interactions'
    }
  ];

  const tabs = [
    { id: 'overview', label: 'Overview', icon: 'LayoutDashboard' },
    { id: 'trends', label: 'Trends', icon: 'TrendingUp' },
    { id: 'heatmap', label: 'Campus Map', icon: 'Map' },
    { id: 'interventions', label: 'Interventions', icon: 'Target' },
    { id: 'reports', label: 'Reports', icon: 'FileText' }
  ];

  const handleFiltersChange = (newFilters) => {
    setFilters(newFilters);
    // Simulate results count update
    setResultsCount(Math.floor(Math.random() * 20000) + 10000);
  };

  useEffect(() => {
    document.title = 'Admin Analytics Dashboard - Mindful Campus';
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <Sidebar isCollapsed={isSidebarCollapsed} onToggle={() => setIsSidebarCollapsed(!isSidebarCollapsed)} />
      <main className={`pt-16 transition-all duration-300 ${isSidebarCollapsed ? 'lg:ml-16' : 'lg:ml-80'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <PageHeader
            title="Analytics Dashboard"
            description="Institutional mental health insights and intervention planning"
            actions={(
              <div className="flex items-center space-x-3">
                <div className="text-sm text-muted-foreground">
                  Last updated: {new Date()?.toLocaleString()}
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  iconName="RefreshCw"
                  iconPosition="left"
                  iconSize={16}
                >
                  Refresh Data
                </Button>
                <Button
                  variant="default"
                  size="sm"
                  iconName="Download"
                  iconPosition="left"
                  iconSize={16}
                >
                  Quick Export
                </Button>
              </div>
            )}
          />

          {/* Filter Panel */}
          <FilterPanel 
            onFiltersChange={handleFiltersChange}
            resultsCount={resultsCount}
          />

          {/* Tab Navigation */}
          <div className="mb-8">
            <div className="border-b border-border">
              <nav className="flex space-x-8">
                {tabs?.map((tab) => (
                  <button
                    key={tab?.id}
                    onClick={() => setActiveTab(tab?.id)}
                    className={`flex items-center space-x-2 py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
                      activeTab === tab?.id
                        ? 'border-primary text-primary' :'border-transparent text-muted-foreground hover:text-foreground hover:border-border'
                    }`}
                  >
                    <Icon name={tab?.icon} size={16} color="currentColor" />
                    <span>{tab?.label}</span>
                  </button>
                ))}
              </nav>
            </div>
          </div>

          {/* Tab Content */}
          <div className="space-y-8">
            {activeTab === 'overview' && (
              <>
                {/* Key Metrics */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {metricsData?.map((metric, index) => (
                    <MetricsCard key={index} {...metric} />
                  ))}
                </div>

                {/* Quick Charts */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <TrendChart
                    title="Mood Trends Over Time"
                    type="line"
                    data={moodTrendData}
                    dataKey="value"
                    color="var(--color-primary)"
                  />
                  <TrendChart
                    title="Screening Score Distribution"
                    type="pie"
                    data={screeningScoreData}
                    dataKey="value"
                    color="var(--color-accent)"
                  />
                </div>
              </>
            )}

            {activeTab === 'trends' && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <TrendChart
                  title="Mental Health Trends"
                  type="line"
                  data={moodTrendData}
                  dataKey="value"
                  color="var(--color-primary)"
                />
                <TrendChart
                  title="Anxiety Levels"
                  type="line"
                  data={moodTrendData}
                  dataKey="anxiety"
                  color="var(--color-warning)"
                />
                <TrendChart
                  title="Stress Patterns"
                  type="bar"
                  data={moodTrendData}
                  dataKey="stress"
                  color="var(--color-error)"
                />
                <TrendChart
                  title="Resource Utilization"
                  type="bar"
                  data={resourceUtilizationData}
                  dataKey="value"
                  color="var(--color-success)"
                />
              </div>
            )}

            {activeTab === 'heatmap' && (
              <CampusHeatmap />
            )}

            {activeTab === 'interventions' && (
              <InterventionRecommendations />
            )}

            {activeTab === 'reports' && (
              <ExportReports />
            )}
          </div>

          {/* Privacy Notice */}
          <div className="mt-12 p-6 bg-muted/50 rounded-soft">
            <div className="flex items-start space-x-3">
              <Icon name="Shield" size={20} color="var(--color-primary)" />
              <div>
                <h3 className="font-medium text-foreground mb-2">Privacy & Compliance</h3>
                <p className="text-sm text-muted-foreground">
                  All data displayed maintains complete student anonymity. Individual student information 
                  is never accessible through this dashboard. Data aggregation follows institutional 
                  privacy policies and regulatory compliance requirements. Access to this dashboard 
                  is logged and monitored for security purposes.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default AdminAnalyticsDashboard;