import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const ForumHeader = ({ 
  searchQuery, 
  onSearchChange, 
  selectedTopic, 
  onTopicChange, 
  onCreatePost,
  totalThreads,
  activeUsers 
}) => {
  const [showGuidelines, setShowGuidelines] = useState(false);

  const topicOptions = [
    { value: 'all', label: 'All Topics' },
    { value: 'academic-stress', label: 'Academic Stress' },
    { value: 'relationships', label: 'Relationships' },
    { value: 'anxiety', label: 'Anxiety & Worry' },
    { value: 'depression', label: 'Feeling Down' },
    { value: 'sleep', label: 'Sleep Issues' },
    { value: 'social', label: 'Social Concerns' },
    { value: 'family', label: 'Family Issues' },
    { value: 'career', label: 'Career Stress' },
    { value: 'general', label: 'General Wellness' }
  ];

  const communityGuidelines = [
    {
      title: "Be Kind & Respectful",
      description: "Treat everyone with compassion. We\'re all here to support each other.",
      icon: "Heart"
    },
    {
      title: "Maintain Anonymity",
      description: "Don't share personal information that could identify you or others.",
      icon: "Shield"
    },
    {
      title: "Stay On Topic",
      description: "Keep discussions relevant to mental health and peer support.",
      icon: "Target"
    },
    {
      title: "No Medical Advice",
      description: "Share experiences, not medical recommendations. Encourage professional help.",
      icon: "AlertTriangle"
    },
    {
      title: "Report Concerns",
      description: "Use the report feature if you see harmful or inappropriate content.",
      icon: "Flag"
    },
    {
      title: "Crisis Support",
      description: "If someone is in crisis, encourage them to seek immediate professional help.",
      icon: "Phone"
    }
  ];

  return (
    <div className="bg-card border-b border-border">
      {/* Main Header */}
      <div className="px-6 py-4">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          {/* Title and Stats */}
          <div className="flex-1">
            <div className="flex items-center space-x-3 mb-2">
              <div className="flex items-center justify-center w-10 h-10 bg-accent/10 rounded-gentle">
                <Icon name="Users" size={20} color="var(--color-accent)" />
              </div>
              <div>
                <h1 className="font-heading font-semibold text-2xl text-foreground">
                  Peer Support Forum
                </h1>
                <p className="text-sm text-muted-foreground font-caption">
                  Anonymous community support • {totalThreads} discussions • {activeUsers} online
                </p>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center space-x-3">
            <Button
              variant="outline"
              onClick={() => setShowGuidelines(true)}
              iconName="Info"
              iconPosition="left"
              iconSize={16}
              className="hidden sm:flex"
            >
              Guidelines
            </Button>
            <Button
              variant="default"
              onClick={onCreatePost}
              iconName="Plus"
              iconPosition="left"
              iconSize={16}
            >
              New Discussion
            </Button>
          </div>
        </div>

        {/* Search and Filter Bar */}
        <div className="flex flex-col sm:flex-row gap-3 mt-4">
          <div className="flex-1">
            <Input
              type="search"
              placeholder="Search discussions..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e?.target?.value)}
              className="w-full"
            />
          </div>
          <div className="sm:w-48">
            <Select
              options={topicOptions}
              value={selectedTopic}
              onChange={onTopicChange}
              placeholder="Filter by topic"
            />
          </div>
        </div>

        {/* Mobile Guidelines Button */}
        <div className="sm:hidden mt-3">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setShowGuidelines(true)}
            iconName="Info"
            iconPosition="left"
            iconSize={16}
            className="w-full justify-start"
          >
            Community Guidelines
          </Button>
        </div>
      </div>
      {/* Community Guidelines Modal */}
      {showGuidelines && (
        <div className="fixed inset-0 z-modal bg-black bg-opacity-50 flex items-center justify-center p-4">
          <div className="bg-card rounded-gentle max-w-2xl w-full max-h-[80vh] overflow-y-auto">
            <div className="sticky top-0 bg-card border-b border-border p-6">
              <div className="flex items-center justify-between">
                <h2 className="font-heading font-semibold text-xl text-foreground">
                  Community Guidelines
                </h2>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setShowGuidelines(false)}
                  iconName="X"
                  iconSize={20}
                  aria-label="Close guidelines"
                />
              </div>
              <p className="text-muted-foreground mt-2 font-caption">
                These guidelines help maintain a safe, supportive environment for everyone.
              </p>
            </div>

            <div className="p-6 space-y-6">
              {communityGuidelines?.map((guideline, index) => (
                <div key={index} className="conversation-card">
                  <div className="flex items-start space-x-4">
                    <div className="flex items-center justify-center w-10 h-10 bg-primary/10 rounded-gentle flex-shrink-0">
                      <Icon name={guideline?.icon} size={18} color="var(--color-primary)" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-medium text-foreground mb-2">
                        {guideline?.title}
                      </h3>
                      <p className="text-sm text-muted-foreground font-caption">
                        {guideline?.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}

              <div className="conversation-card bg-muted/50">
                <div className="flex items-start space-x-3">
                  <Icon name="Shield" size={18} color="var(--color-success)" />
                  <div>
                    <h3 className="font-medium text-foreground mb-2">
                      Your Privacy is Protected
                    </h3>
                    <p className="text-sm text-muted-foreground font-caption">
                      All discussions are anonymous and encrypted. Trained volunteer moderators 
                      monitor content to ensure safety while maintaining your privacy.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ForumHeader;