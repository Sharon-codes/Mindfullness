import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import ScreeningSelector from './components/ScreeningSelector';
import ScreeningIntroduction from './components/ScreeningIntroduction';
import ScreeningQuestion from './components/ScreeningQuestion';
import ScreeningResults from './components/ScreeningResults';

const PsychologicalScreening = () => {
  const [currentStep, setCurrentStep] = useState('selector'); // selector, introduction, screening, results
  const [selectedTool, setSelectedTool] = useState(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [responses, setResponses] = useState({});
  // No admin sidebar here for a cleaner flow
  const [completedScreenings, setCompletedScreenings] = useState({
    'phq-9': new Date(Date.now() - 7 * 24 * 60 * 60 * 1000), // 7 days ago
    'gad-7': null
  });

  // Mock screening questions data
  const screeningQuestions = {
    'phq-9': [
      {
        id: 1,
        text: "Little interest or pleasure in doing things",
        context: "This includes activities you usually enjoy, hobbies, spending time with friends, or things that normally make you feel good.",
        culturalNote: "Consider activities important in your cultural context, such as family gatherings, religious practices, or community events."
      },
      {
        id: 2,
        text: "Feeling down, depressed, or hopeless",
        context: "This refers to persistent feelings of sadness, emptiness, or despair that affect your daily life.",
        culturalNote: null
      },
      {
        id: 3,
        text: "Trouble falling or staying asleep, or sleeping too much",
        context: "This includes difficulty with your normal sleep patterns, whether sleeping too little or too much.",
        culturalNote: "Consider your typical sleep schedule and cultural practices around rest and sleep timing."
      },
      {
        id: 4,
        text: "Feeling tired or having little energy",
        context: "This refers to physical and mental fatigue that interferes with your daily activities and responsibilities.",
        culturalNote: null
      },
      {
        id: 5,
        text: "Poor appetite or overeating",
        context: "Changes in your eating patterns, whether eating much less or much more than usual.",
        culturalNote: "Consider changes in your relationship with food, including cultural or family meal patterns."
      },
      {
        id: 6,
        text: "Feeling bad about yourself — or that you are a failure or have let yourself or your family down",
        context: "This includes feelings of worthlessness, guilt, or self-criticism that seem excessive or persistent.",
        culturalNote: "In many cultures, family expectations are important. Consider whether these feelings are proportionate to actual situations."
      },
      {
        id: 7,
        text: "Trouble concentrating on things, such as reading the newspaper or watching television",
        context: "Difficulty focusing on tasks, studies, work, or activities that normally wouldn't be challenging.",
        culturalNote: null
      },
      {
        id: 8,
        text: "Moving or speaking so slowly that other people could have noticed. Or the opposite — being so fidgety or restless that you have been moving around a lot more than usual",
        context: "Noticeable changes in your physical movements or speech patterns that others might observe.",
        culturalNote: null
      },
      {
        id: 9,
        text: "Thoughts that you would be better off dead, or of hurting yourself",
        context: "Any thoughts of death, dying, or self-harm, even if you don't intend to act on them.",
        culturalNote: "These thoughts are serious regardless of cultural background. Please seek immediate help if you're experiencing this."
      }
    ],
    'gad-7': [
      {
        id: 1,
        text: "Feeling nervous, anxious, or on edge",
        context: "This includes general feelings of worry, tension, or uneasiness that seem excessive or hard to control.",
        culturalNote: null
      },
      {
        id: 2,
        text: "Not being able to stop or control worrying",
        context: "When worry thoughts keep coming back despite your efforts to stop them or focus on other things.",
        culturalNote: "Consider worries that may be culturally relevant, such as family expectations or academic pressure."
      },
      {
        id: 3,
        text: "Worrying too much about different things",
        context: "Excessive worry about various aspects of life - studies, relationships, future, health, family, etc.",
        culturalNote: null
      },
      {
        id: 4,
        text: "Trouble relaxing",
        context: "Difficulty unwinding, resting, or feeling calm even during free time or leisure activities.",
        culturalNote: "This includes trouble relaxing during cultural or religious practices that usually bring peace."
      },
      {
        id: 5,
        text: "Being so restless that it is hard to sit still",
        context: "Physical restlessness or agitation that makes it difficult to remain in one place or position.",
        culturalNote: null
      },
      {
        id: 6,
        text: "Becoming easily annoyed or irritable",
        context: "Getting upset, frustrated, or angry more easily than usual, often over small things.",
        culturalNote: "Consider changes in your patience with family, friends, or cultural obligations."
      },
      {
        id: 7,
        text: "Feeling afraid, as if something awful might happen",
        context: "A sense of impending doom or fear that something bad will occur, even without specific reason.",
        culturalNote: null
      }
    ]
  };

  useEffect(() => {
    // Reset responses when changing tools
    if (selectedTool) {
      setResponses({});
      setCurrentQuestionIndex(0);
    }
  }, [selectedTool]);

  const handleSelectScreening = (toolId) => {
    setSelectedTool(toolId);
    setCurrentStep('introduction');
  };

  const handleStartScreening = () => {
    setCurrentStep('screening');
    setCurrentQuestionIndex(0);
    setResponses({});
  };

  const handleAnswerSelect = (value) => {
    const currentQuestion = screeningQuestions?.[selectedTool]?.[currentQuestionIndex];
    const newResponses = {
      ...responses,
      [currentQuestion?.id]: value
    };
    setResponses(newResponses);

    // Auto-advance to next question after a brief delay
    setTimeout(() => {
      if (currentQuestionIndex < screeningQuestions?.[selectedTool]?.length - 1) {
        setCurrentQuestionIndex(currentQuestionIndex + 1);
      } else {
        // Calculate score and show results
        const totalScore = Object.values(newResponses)?.reduce((sum, score) => sum + score, 0);
        setCurrentStep('results');
        
        // Update completed screenings
        setCompletedScreenings(prev => ({
          ...prev,
          [selectedTool]: new Date()
        }));
      }
    }, 500);
  };

  const handleRetakeScreening = () => {
    setCurrentStep('introduction');
    setResponses({});
    setCurrentQuestionIndex(0);
  };

  const handleBackToSelector = () => {
    setCurrentStep('selector');
    setSelectedTool(null);
    setResponses({});
    setCurrentQuestionIndex(0);
  };

  const calculateScore = () => {
    return Object.values(responses)?.reduce((sum, score) => sum + score, 0);
  };

  const currentQuestions = selectedTool ? screeningQuestions?.[selectedTool] : [];
  const currentQuestion = currentQuestions?.[currentQuestionIndex];
  const totalScore = calculateScore();

  return (
    <>
      <Helmet>
        <title>Psychological Screening - Mindful Campus</title>
        <meta name="description" content="Complete confidential mental health screenings including PHQ-9 and GAD-7 assessments to understand your wellbeing and access appropriate support resources." />
        <meta name="keywords" content="mental health screening, PHQ-9, GAD-7, depression assessment, anxiety screening, student wellbeing" />
      </Helmet>
      <div className="min-h-screen bg-background">
        <Header />
        <main className="pt-16">
          <div className="container mx-auto px-4 py-8 max-w-3xl">
            {currentStep === 'selector' && (
              <ScreeningSelector
                onSelectScreening={handleSelectScreening}
                completedScreenings={completedScreenings}
              />
            )}

            {currentStep === 'introduction' && (
              <ScreeningIntroduction
                onStartScreening={handleStartScreening}
                selectedTool={selectedTool}
              />
            )}

            {currentStep === 'screening' && currentQuestion && (
              <div className="space-y-6">
                {/* Navigation Header */}
                <div className="flex items-center justify-between mb-6">
                  <button
                    onClick={handleBackToSelector}
                    className="flex items-center space-x-2 text-muted-foreground hover:text-foreground transition-gentle"
                  >
                    <span className="text-sm font-caption">← Back to Screenings</span>
                  </button>
                  <div className="text-sm text-muted-foreground font-caption">
                    {selectedTool?.toUpperCase()} Assessment
                  </div>
                </div>

                <ScreeningQuestion
                  question={currentQuestion}
                  currentAnswer={responses?.[currentQuestion?.id]}
                  onAnswerSelect={handleAnswerSelect}
                  questionNumber={currentQuestionIndex + 1}
                  totalQuestions={currentQuestions?.length}
                  screeningType={selectedTool}
                />
              </div>
            )}

            {currentStep === 'results' && (
              <div className="space-y-6">
                {/* Navigation Header */}
                <div className="flex items-center justify-between mb-6">
                  <button
                    onClick={handleBackToSelector}
                    className="flex items-center space-x-2 text-muted-foreground hover:text-foreground transition-gentle"
                  >
                    <span className="text-sm font-caption">← Back to Screenings</span>
                  </button>
                  <div className="text-sm text-muted-foreground font-caption">
                    {selectedTool?.toUpperCase()} Results
                  </div>
                </div>

                <ScreeningResults
                  screeningType={selectedTool}
                  score={totalScore}
                  responses={responses}
                  onRetakeScreening={handleRetakeScreening}
                />
              </div>
            )}
          </div>
        </main>
      </div>
    </>
  );
};

export default PsychologicalScreening;