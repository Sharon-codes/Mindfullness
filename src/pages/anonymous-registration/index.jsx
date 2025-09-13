import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../components/ui/Header';
import Sidebar from '../../components/ui/Sidebar';
import PrivacyAssurance from './components/PrivacyAssurance';
import RegistrationForm from './components/RegistrationForm';
import AnonymousIdDisplay from './components/AnonymousIdDisplay';
import Icon from '../../components/AppIcon';

const AnonymousRegistration = () => {
  const [currentStep, setCurrentStep] = useState('form');
  const [registrationData, setRegistrationData] = useState(null);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    // Check if user is already registered
    const existingUser = localStorage.getItem('mindfulCampusUser');
    if (existingUser) {
      navigate('/student-dashboard');
    }

    // Set page title
    document.title = 'Anonymous Registration - Mindful Campus';
  }, [navigate]);

  const handleRegistrationSuccess = (data) => {
    setRegistrationData(data);
    setCurrentStep('success');
  };

  const handleContinueToDashboard = () => {
    navigate('/student-dashboard');
  };

  const toggleSidebar = () => {
    setSidebarCollapsed(!sidebarCollapsed);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <Sidebar isCollapsed={sidebarCollapsed} onToggle={toggleSidebar} />
      <main className={`pt-16 transition-all duration-300 ${sidebarCollapsed ? 'lg:ml-16' : 'lg:ml-80'}`}>
        <div className="container mx-auto px-4 py-8 max-w-6xl">
          {/* Page Header */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-4">
              <Icon name="Shield" size={32} color="var(--color-primary)" />
            </div>
            <h1 className="font-heading font-bold text-3xl md:text-4xl text-foreground mb-3">
              Join Mindful Campus Anonymously
            </h1>
            <p className="text-lg text-muted-foreground font-caption max-w-2xl mx-auto leading-relaxed">
              Create your confidential account and access mental health support with complete privacy protection. 
              Your identity remains anonymous while you get the help you deserve.
            </p>
          </div>

          {/* Progress Indicator */}
          <div className="max-w-md mx-auto mb-8">
            <div className="flex items-center justify-center space-x-4">
              <div className={`flex items-center justify-center w-8 h-8 rounded-full border-2 transition-colors ${
                currentStep === 'form' ? 'bg-primary border-primary text-primary-foreground' : 
                currentStep === 'success' ? 'bg-success border-success text-success-foreground' : 
                'border-muted-foreground text-muted-foreground'
              }`}>
                {currentStep === 'success' ? (
                  <Icon name="Check" size={16} color="currentColor" />
                ) : (
                  <span className="text-sm font-medium">1</span>
                )}
              </div>
              
              <div className={`h-0.5 w-16 transition-colors ${
                currentStep === 'success' ? 'bg-success' : 'bg-muted'
              }`} />
              
              <div className={`flex items-center justify-center w-8 h-8 rounded-full border-2 transition-colors ${
                currentStep === 'success' ? 'bg-primary border-primary text-primary-foreground' : 
                'border-muted text-muted-foreground'
              }`}>
                {currentStep === 'success' ? (
                  <Icon name="User" size={16} color="currentColor" />
                ) : (
                  <span className="text-sm font-medium">2</span>
                )}
              </div>
            </div>
            
            <div className="flex justify-between mt-2">
              <span className="text-sm text-muted-foreground font-caption">Registration</span>
              <span className="text-sm text-muted-foreground font-caption">Complete</span>
            </div>
          </div>

          {/* Main Content */}
          <div className="space-y-8">
            {currentStep === 'form' && (
              <>
                <PrivacyAssurance />
                <RegistrationForm onRegistrationSuccess={handleRegistrationSuccess} />
              </>
            )}

            {currentStep === 'success' && registrationData && (
              <AnonymousIdDisplay 
                anonymousId={registrationData?.anonymousId}
                onContinue={handleContinueToDashboard}
              />
            )}
          </div>

          {/* Footer Information */}
          <div className="mt-12 pt-8 border-t border-border">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
              <div className="space-y-2">
                <Icon name="Users" size={24} color="var(--color-primary)" className="mx-auto" />
                <h3 className="font-medium text-foreground">Trusted Community</h3>
                <p className="text-sm text-muted-foreground font-caption">
                  Join thousands of students who have found support through our platform
                </p>
              </div>
              
              <div className="space-y-2">
                <Icon name="Clock" size={24} color="var(--color-primary)" className="mx-auto" />
                <h3 className="font-medium text-foreground">24/7 Available</h3>
                <p className="text-sm text-muted-foreground font-caption">
                  Access support resources and community help whenever you need it
                </p>
              </div>
              
              <div className="space-y-2">
                <Icon name="Award" size={24} color="var(--color-primary)" className="mx-auto" />
                <h3 className="font-medium text-foreground">Professionally Backed</h3>
                <p className="text-sm text-muted-foreground font-caption">
                  Developed with mental health professionals and educational institutions
                </p>
              </div>
            </div>
          </div>

          {/* Emergency Support Notice */}
          <div className="mt-8 conversation-card bg-error/5 border border-error/20">
            <div className="flex items-start space-x-3">
              <Icon name="Phone" size={20} color="var(--color-error)" />
              <div>
                <h4 className="font-medium text-foreground mb-1">
                  Need Immediate Help?
                </h4>
                <p className="text-sm text-muted-foreground font-caption mb-3">
                  If you're experiencing a mental health crisis, please reach out for immediate support:
                </p>
                <div className="space-y-1 text-sm">
                  <div className="text-error font-medium">National Suicide Prevention Lifeline: 988</div>
                  <div className="text-error font-medium">Crisis Text Line: Text HOME to 741741</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default AnonymousRegistration;