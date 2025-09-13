import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/ui/Header';
import WelcomeHeader from './components/WelcomeHeader';
import QuickActionCards from './components/QuickActionCards';
import RecentActivity from './components/RecentActivity';
import WellnessResources from './components/WellnessResources';
import UpcomingAppointments from './components/UpcomingAppointments';
import AICompanionButton from './components/AICompanionButton';
import PrivacyReminder from './components/PrivacyReminder';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';

const StudentDashboard = () => {
  const [showChatbot, setShowChatbot] = useState(false);
  const [showCrisisOverlay, setShowCrisisOverlay] = useState(false);
  const navigate = useNavigate();

  // Mock user data
  const userData = {
    id: 'anon_' + Math.random()?.toString(36)?.substr(2, 9),
    displayName: 'Anonymous Student',
    currentMood: 'good',
    lastCheckIn: 'Today, 9:30 AM',
    joinDate: '2025-01-15'
  };

  // Mock recent activities
  const recentActivities = [
    {
      id: 1,
      type: 'checkin',
      title: 'Daily Mood Check-in',
      description: 'Recorded feeling good with moderate energy levels',
      timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
      status: 'completed'
    },
    {
      id: 2,
      type: 'screening',
      title: 'PHQ-9 Depression Screening',
      description: 'Completed psychological assessment questionnaire',
      timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000), // 1 day ago
      status: 'completed'
    },
    {
      id: 3,
      type: 'forum',
      title: 'Peer Support Forum',
      description: 'Participated in study stress discussion thread',
      timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000), // 2 days ago
      status: 'completed'
    },
    {
      id: 4,
      type: 'appointment',
      title: 'Counseling Session Scheduled',
      description: 'Booked session with Dr. Sarah Johnson for next week',
      timestamp: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000), // 3 days ago
      status: 'pending'
    }
  ];

  // Mock upcoming appointments
  const upcomingAppointments = [
    {
      id: 1,
      type: 'Individual Counseling',
      counselorName: 'Dr. Sarah Johnson',
      dateTime: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000), // 2 days from now
      location: 'Campus Wellness Center, Room 201',
      notes: 'Follow-up session for anxiety management techniques'
    },
    {
      id: 2,
      type: 'Group Therapy',
      counselorName: 'Dr. Michael Chen',
      dateTime: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000), // 5 days from now
      location: 'Student Center, Conference Room B',
      notes: 'Stress management workshop for exam preparation'
    }
  ];

  // Crisis resources
  const crisisResources = [
    { name: 'National Suicide Prevention Lifeline', number: '988', available: '24/7' },
    { name: 'Crisis Text Line', number: 'Text HOME to 741741', available: '24/7' },
    { name: 'Campus Counseling Center', number: '(555) 123-4567', available: 'Mon-Fri 8AM-6PM' },
    { name: 'Student Emergency Hotline', number: '(555) 987-6543', available: '24/7' }
  ];

  const handleChatbotOpen = () => {
    setShowChatbot(true);
    console.log('Opening AI chatbot interface');
  };

  const handleCrisisSupport = () => {
    setShowCrisisOverlay(true);
  };

  // Sidebar removed from Student Dashboard for a calmer layout

  useEffect(() => {
    // Simulate loading user preferences and recent data
    console.log('Loading dashboard data for user:', userData?.displayName);
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-16">
        <div className="container mx-auto px-4 py-8 max-w-6xl">
          {/* Welcome Section */}
          <div className="mb-8">
            <WelcomeHeader 
              userName={userData?.displayName}
              currentMood={userData?.currentMood}
              lastCheckIn={userData?.lastCheckIn}
            />
          </div>

          {/* Quick Actions (Approved three) */}
          <div className="mb-8">
            <QuickActionCards 
              onChatbotOpen={handleChatbotOpen}
              onCrisisSupport={handleCrisisSupport}
            />
          </div>

          {/* Main Content Grid: Upcoming + Resources only for calmness */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
            <div className="lg:col-span-2">
              <UpcomingAppointments appointments={upcomingAppointments} />
            </div>
            <div className="lg:col-span-1">
              <PrivacyReminder />
            </div>
          </div>

          {/* Wellness Resources */}
          <div className="mb-8">
            <WellnessResources />
          </div>
        </div>
      </main>
      {/* AI Companion Button */}
      <AICompanionButton onChatOpen={handleChatbotOpen} />
      {/* Chatbot Modal */}
      {showChatbot && (
        <div className="fixed inset-0 z-50 bg-black bg-opacity-50 flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-label="AI Companion">
          <div className="bg-card rounded-gentle max-w-2xl w-full h-96 shadow-soft-3">
            <div className="flex items-center justify-between p-6 border-b border-border">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                  <Icon name="MessageCircle" size={20} color="white" />
                </div>
                <div>
                  <h2 className="font-heading font-semibold text-lg text-foreground">
                    AI Companion
                  </h2>
                  <p className="text-sm text-success font-caption">Online • Ready to help</p>
                </div>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setShowChatbot(false)}
                iconName="X"
                iconSize={20}
                aria-label="Close"
              />
            </div>
            
            <div className="p-6 h-64 flex items-center justify-center">
              <div className="text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Icon name="MessageCircle" size={32} color="var(--color-primary)" />
                </div>
                <p className="text-muted-foreground font-caption">
                  AI Chatbot interface would be implemented here with real-time messaging capabilities.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
      {/* Crisis Support Overlay */}
      {showCrisisOverlay && (
        <div className="fixed inset-0 z-50 bg-black bg-opacity-50 flex items-center justify-center p-4">
          <div className="bg-card rounded-gentle max-w-md w-full p-6 shadow-soft-3">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-heading font-semibold text-xl text-foreground">
                Crisis Support Resources
              </h2>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setShowCrisisOverlay(false)}
                iconName="X"
                iconSize={20}
              />
            </div>

            <p className="text-muted-foreground mb-6 font-caption">
              If you're experiencing a mental health crisis, please reach out for immediate support. 
              You are not alone.
            </p>

            <div className="space-y-4">
              {crisisResources?.map((resource, index) => (
                <div key={index} className="conversation-card">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="font-medium text-foreground mb-1">
                        {resource?.name}
                      </h3>
                      <p className="text-primary font-mono font-medium text-lg mb-1">
                        {resource?.number}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        Available: {resource?.available}
                      </p>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => window.open(`tel:${resource?.number?.replace(/\D/g, '')}`)}
                      iconName="Phone"
                      iconPosition="left"
                      iconSize={16}
                    >
                      Call
                    </Button>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 p-4 bg-muted rounded-soft">
              <p className="text-sm text-muted-foreground font-caption">
                <Icon name="Shield" size={16} color="currentColor" className="inline mr-2" />
                Your privacy is protected. All crisis support interactions remain confidential.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default StudentDashboard;