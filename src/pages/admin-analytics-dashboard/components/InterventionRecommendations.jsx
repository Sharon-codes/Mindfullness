import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const InterventionRecommendations = () => {
  const [selectedRecommendation, setSelectedRecommendation] = useState(null);

  const recommendations = [
    {
      id: 1,
      priority: 'high',
      title: 'Increase Counseling Capacity During Exam Period',
      description: 'Data shows 40% spike in anxiety levels during mid-terms. Consider adding evening counseling slots.',
      impact: 'High',
      effort: 'Medium',
      timeline: '2-3 weeks',
      affectedStudents: 1250,
      metrics: {
        currentUtilization: '85%',
        projectedImprovement: '25%',
        costEstimate: '₹2,50,000'
      },
      actions: [
        'Hire 2 additional part-time counselors',
        'Extend counseling center hours to 8 PM',
        'Set up temporary counseling stations in dormitories',
        'Launch targeted outreach campaign'
      ],
      evidence: 'Based on 3-month trend analysis showing consistent patterns during exam periods across all departments.'
    },
    {
      id: 2,
      priority: 'medium',
      title: 'Enhance Peer Support Program in Engineering Department',
      description: 'Engineering students show lower engagement with peer support (15% vs campus average of 28%).',
      impact: 'Medium',
      effort: 'Low',
      timeline: '4-6 weeks',
      affectedStudents: 850,
      metrics: {
        currentEngagement: '15%',
        targetEngagement: '25%',
        costEstimate: '₹75,000'
      },
      actions: [
        'Recruit engineering student volunteers',
        'Create tech-focused support groups',
        'Partner with engineering student organizations',
        'Develop STEM-specific mental health resources'
      ],
      evidence: 'Department-specific analysis reveals cultural barriers and preference for technical solutions.'
    },
    {
      id: 3,
      priority: 'high',
      title: 'Implement Proactive Outreach for High-Risk Students',
      description: 'AI analysis identifies 45 students with concerning patterns who haven\'t sought help.',
      impact: 'Very High',
      effort: 'High',
      timeline: '1-2 weeks',
      affectedStudents: 45,
      metrics: {
        riskReduction: '60%',
        interventionSuccess: '78%',
        costEstimate: '₹1,20,000'
      },
      actions: [
        'Deploy trained counselors for individual outreach',
        'Create personalized intervention plans',
        'Coordinate with academic advisors',
        'Establish follow-up protocols'
      ],
      evidence: 'Predictive model identifies students with 85% accuracy based on engagement patterns and screening scores.'
    },
    {
      id: 4,
      priority: 'low',
      title: 'Optimize Resource Content for Mobile Users',
      description: 'Mobile users have 30% lower engagement with psychoeducational resources.',
      impact: 'Medium',
      effort: 'Medium',
      timeline: '6-8 weeks',
      affectedStudents: 2100,
      metrics: {
        mobileEngagement: '45%',
        targetEngagement: '65%',
        costEstimate: '₹1,80,000'
      },
      actions: [
        'Redesign resources for mobile-first experience',
        'Create bite-sized content modules',
        'Implement progressive web app features',
        'Add offline content access'
      ],
      evidence: 'User analytics show significant drop-off rates on mobile devices, particularly for longer content.'
    }
  ];

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'text-error bg-error/10 border-error/20';
      case 'medium': return 'text-warning bg-warning/10 border-warning/20';
      case 'low': return 'text-success bg-success/10 border-success/20';
      default: return 'text-muted-foreground bg-muted/10 border-border';
    }
  };

  const getPriorityIcon = (priority) => {
    switch (priority) {
      case 'high': return 'AlertTriangle';
      case 'medium': return 'AlertCircle';
      case 'low': return 'Info';
      default: return 'Circle';
    }
  };

  return (
    <div className="conversation-card bg-card p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="font-heading font-semibold text-xl text-foreground mb-2">
            AI-Powered Intervention Recommendations
          </h3>
          <p className="text-muted-foreground">
            Data-driven suggestions for improving campus mental health outcomes
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <Button
            variant="outline"
            size="sm"
            iconName="RefreshCw"
            iconPosition="left"
            iconSize={16}
          >
            Refresh Analysis
          </Button>
          <Button
            variant="outline"
            size="sm"
            iconName="Download"
            iconPosition="left"
            iconSize={16}
          >
            Export Report
          </Button>
        </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recommendations List */}
        <div className="space-y-4">
          {recommendations?.map((rec) => (
            <div
              key={rec?.id}
              className={`p-4 rounded-soft border-2 cursor-pointer transition-all duration-200 ${
                selectedRecommendation?.id === rec?.id 
                  ? 'border-primary bg-primary/5' :'border-border hover:border-primary/50 hover:bg-muted/30'
              }`}
              onClick={() => setSelectedRecommendation(rec)}
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center space-x-2">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getPriorityColor(rec?.priority)}`}>
                    <Icon name={getPriorityIcon(rec?.priority)} size={12} color="currentColor" className="inline mr-1" />
                    {rec?.priority?.toUpperCase()}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    {rec?.affectedStudents} students affected
                  </span>
                </div>
                <Icon 
                  name={selectedRecommendation?.id === rec?.id ? "ChevronDown" : "ChevronRight"} 
                  size={16} 
                  color="var(--color-muted-foreground)" 
                />
              </div>
              
              <h4 className="font-medium text-foreground mb-2">{rec?.title}</h4>
              <p className="text-sm text-muted-foreground mb-3">{rec?.description}</p>
              
              <div className="flex items-center justify-between text-xs">
                <div className="flex items-center space-x-4">
                  <span className="text-muted-foreground">
                    Impact: <span className="font-medium text-foreground">{rec?.impact}</span>
                  </span>
                  <span className="text-muted-foreground">
                    Timeline: <span className="font-medium text-foreground">{rec?.timeline}</span>
                  </span>
                </div>
                <span className="font-medium text-primary">{rec?.metrics?.costEstimate}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Detailed View */}
        <div className="lg:sticky lg:top-4">
          {selectedRecommendation ? (
            <div className="conversation-card bg-muted/30 p-6">
              <div className="flex items-start justify-between mb-4">
                <h4 className="font-heading font-semibold text-lg text-foreground">
                  {selectedRecommendation?.title}
                </h4>
                <span className={`px-3 py-1 rounded-full text-sm font-medium border ${getPriorityColor(selectedRecommendation?.priority)}`}>
                  {selectedRecommendation?.priority?.toUpperCase()} PRIORITY
                </span>
              </div>

              <p className="text-muted-foreground mb-6">{selectedRecommendation?.description}</p>

              {/* Key Metrics */}
              <div className="grid grid-cols-2 gap-4 mb-6">
                {Object.entries(selectedRecommendation?.metrics)?.map(([key, value]) => (
                  <div key={key} className="text-center p-3 bg-card rounded-soft">
                    <div className="text-lg font-semibold text-foreground">{value}</div>
                    <div className="text-xs text-muted-foreground capitalize">
                      {key?.replace(/([A-Z])/g, ' $1')?.trim()}
                    </div>
                  </div>
                ))}
              </div>

              {/* Action Items */}
              <div className="mb-6">
                <h5 className="font-medium text-foreground mb-3 flex items-center">
                  <Icon name="CheckSquare" size={16} color="var(--color-primary)" className="mr-2" />
                  Recommended Actions
                </h5>
                <div className="space-y-2">
                  {selectedRecommendation?.actions?.map((action, index) => (
                    <div key={index} className="flex items-start space-x-3 p-2 rounded-minimal hover:bg-card/50">
                      <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center mt-0.5">
                        <span className="text-xs font-medium text-primary">{index + 1}</span>
                      </div>
                      <span className="text-sm text-foreground">{action}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Evidence */}
              <div className="mb-6">
                <h5 className="font-medium text-foreground mb-2 flex items-center">
                  <Icon name="BarChart3" size={16} color="var(--color-success)" className="mr-2" />
                  Supporting Evidence
                </h5>
                <p className="text-sm text-muted-foreground bg-card/50 p-3 rounded-soft">
                  {selectedRecommendation?.evidence}
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex space-x-3">
                <Button
                  variant="default"
                  size="sm"
                  iconName="Play"
                  iconPosition="left"
                  iconSize={16}
                  className="flex-1"
                >
                  Implement Plan
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  iconName="Calendar"
                  iconPosition="left"
                  iconSize={16}
                >
                  Schedule Review
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  iconName="X"
                  iconSize={16}
                >
                  Dismiss
                </Button>
              </div>
            </div>
          ) : (
            <div className="conversation-card bg-muted/30 p-6 text-center">
              <Icon name="MousePointer" size={48} color="var(--color-muted-foreground)" className="mx-auto mb-4" />
              <h4 className="font-medium text-foreground mb-2">Select a Recommendation</h4>
              <p className="text-sm text-muted-foreground">
                Click on any recommendation to view detailed implementation plans and supporting data.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default InterventionRecommendations;