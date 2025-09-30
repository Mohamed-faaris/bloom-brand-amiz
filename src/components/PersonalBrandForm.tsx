import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { ChevronLeft, ChevronRight, Check, User, Target, Users, Palette, Globe } from 'lucide-react';
import { PersonalBackgroundSection } from './form-sections/PersonalBackgroundSection';
import { GoalsVisionSection } from './form-sections/GoalsVisionSection';
import { TargetAudienceSection } from './form-sections/TargetAudienceSection';
import { BrandVoiceSection } from './form-sections/BrandVoiceSection';
import { DigitalPresenceSection } from './form-sections/DigitalPresenceSection';
import { FormSummary } from './form-sections/FormSummary';

export interface FormData {
  // Section A: Personal Background
  fullName: string;
  preferredName: string;
  currentRole: string;
  organization: string;
  achievements: string[];
  awards: string;
  skills: string[];
  values: string[];

  // Section B: Goals & Vision
  shortTermGoals: string;
  longTermGoals: string;
  audiencePerception: string;
  aims: string[];
  otherAims: string;

  // Section C: Target Audience
  idealAudience: string;
  desiredActions: string;
  roleModels: string;
  inspiration: string;

  // Section D: Brand Voice & Style
  personalityWords: string[];
  tone: string;
  avoidWords: string;
  visualPreferences: string;

  // Section E: Digital Presence
  platforms: string[];
  website: string;
  challenges: string;
  highlights: string;
}

const sections = [
  { id: 'personal', title: 'Personal Background', icon: User },
  { id: 'goals', title: 'Goals & Vision', icon: Target },
  { id: 'audience', title: 'Target Audience', icon: Users },
  { id: 'voice', title: 'Brand Voice & Style', icon: Palette },
  { id: 'digital', title: 'Digital Presence', icon: Globe },
  { id: 'summary', title: 'Summary', icon: Check },
];

export const PersonalBrandForm: React.FC = () => {
  const [currentSection, setCurrentSection] = useState(0);
  const [formData, setFormData] = useState<FormData>({
    fullName: '',
    preferredName: '',
    currentRole: '',
    organization: '',
    achievements: ['', '', ''],
    awards: '',
    skills: ['', '', '', '', ''],
    values: ['', '', ''],
    shortTermGoals: '',
    longTermGoals: '',
    audiencePerception: '',
    aims: [],
    otherAims: '',
    idealAudience: '',
    desiredActions: '',
    roleModels: '',
    inspiration: '',
    personalityWords: ['', '', '', '', ''],
    tone: '',
    avoidWords: '',
    visualPreferences: '',
    platforms: [],
    website: '',
    challenges: '',
    highlights: '',
  });

  const updateFormData = (updates: Partial<FormData>) => {
    setFormData(prev => ({ ...prev, ...updates }));
  };

  const nextSection = () => {
    if (currentSection < sections.length - 1) {
      setCurrentSection(currentSection + 1);
    }
  };

  const prevSection = () => {
    if (currentSection > 0) {
      setCurrentSection(currentSection - 1);
    }
  };

  const progress = ((currentSection + 1) / sections.length) * 100;

  const renderCurrentSection = () => {
    switch (currentSection) {
      case 0:
        return <PersonalBackgroundSection formData={formData} updateFormData={updateFormData} />;
      case 1:
        return <GoalsVisionSection formData={formData} updateFormData={updateFormData} />;
      case 2:
        return <TargetAudienceSection formData={formData} updateFormData={updateFormData} />;
      case 3:
        return <BrandVoiceSection formData={formData} updateFormData={updateFormData} />;
      case 4:
        return <DigitalPresenceSection formData={formData} updateFormData={updateFormData} />;
      case 5:
        return <FormSummary formData={formData} />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-brand-gradient p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8 fade-in">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">
            Personal Brand
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-white to-blue-200"> Assessment</span>
          </h1>
          <p className="text-xl text-white/80 max-w-2xl mx-auto">
            Discover your unique brand story and create a powerful personal presence that resonates with your audience.
          </p>
        </div>

        {/* Progress Section */}
        <Card className="form-card mb-8 scale-in">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-foreground">
                Step {currentSection + 1} of {sections.length}
              </h2>
              <span className="text-sm text-muted-foreground">
                {Math.round(progress)}% Complete
              </span>
            </div>
            <Progress value={progress} className="h-2 mb-4" />
            <div className="flex items-center justify-between">
              {sections.map((section, index) => {
                const Icon = section.icon;
                const isActive = index === currentSection;
                const isCompleted = index < currentSection;
                
                return (
                  <div
                    key={section.id}
                    className={`flex flex-col items-center space-y-2 ${
                      isActive ? 'text-primary' : isCompleted ? 'text-brand-success' : 'text-muted-foreground'
                    }`}
                  >
                    <div
                      className={`p-2 rounded-full transition-all duration-300 ${
                        isActive
                          ? 'bg-primary text-primary-foreground brand-shadow'
                          : isCompleted
                          ? 'bg-brand-success text-white'
                          : 'bg-muted'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                    </div>
                    <span className="text-xs font-medium text-center hidden md:block">
                      {section.title}
                    </span>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Form Section */}
        <Card className="form-card slide-in">
          <CardHeader>
            <CardTitle className="text-2xl text-center text-foreground">
              {sections[currentSection].title}
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6 md:p-8">
            {renderCurrentSection()}
          </CardContent>
        </Card>

        {/* Navigation */}
        <div className="flex justify-between items-center mt-8 fade-in">
          <Button
            variant="outline"
            onClick={prevSection}
            disabled={currentSection === 0}
            className="flex items-center space-x-2"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Previous</span>
          </Button>

          <div className="hidden md:flex space-x-2">
            {sections.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSection(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentSection
                    ? 'bg-primary scale-125'
                    : index < currentSection
                    ? 'bg-brand-success'
                    : 'bg-muted'
                }`}
              />
            ))}
          </div>

          <Button
            onClick={nextSection}
            disabled={currentSection === sections.length - 1}
            className="flex items-center space-x-2 bg-primary hover:bg-primary/90 brand-shadow"
          >
            <span>{currentSection === sections.length - 2 ? 'Review' : 'Next'}</span>
            <ChevronRight className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  );
};