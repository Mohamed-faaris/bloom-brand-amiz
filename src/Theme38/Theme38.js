import React, { useState } from "react";
import { PersonalBackgroundSection } from "./PersonalBackgroundSection";
import { GoalsVisionSection } from "./GoalsVisionSection";
import { TargetAudienceSection } from "./TargetAudienceSection";
import { BrandVoiceSection } from "./BrandVoiceSection";
import { DigitalPresenceSection } from "./DigitalPresenceSection";
import { FormSummary } from "./FormSummary";

const sections = [
  { id: "personal", title: "Personal Background" },
  { id: "goals", title: "Goals & Vision" },
  { id: "audience", title: "Target Audience" },
  { id: "voice", title: "Brand Voice & Style" },
  { id: "digital", title: "Digital Presence" },
  { id: "summary", title: "Summary" },
];

export const Theme38 = () => {
  const [currentSection, setCurrentSection] = useState(0);
  const [formData, setFormData] = useState({
    fullName: "",
    preferredName: "",
    currentRole: "",
    organization: "",
    achievements: ["", "", ""],
    awards: "",
    skills: ["", "", "", "", ""],
    values: ["", "", ""],
    shortTermGoals: "",
    longTermGoals: "",
    audiencePerception: "",
    aims: [],
    otherAims: "",
    idealAudience: "",
    desiredActions: "",
    roleModels: "",
    inspiration: "",
    personalityWords: ["", "", "", "", ""],
    tone: "",
    avoidWords: "",
    visualPreferences: "",
    platforms: [],
    website: "",
    challenges: "",
    highlights: "",
  });

  const updateFormData = (updates) => {
    setFormData((prev) => ({ ...prev, ...updates }));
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

  const renderCurrentSection = () => {
    switch (currentSection) {
      case 0:
        return (
          <PersonalBackgroundSection
            formData={formData}
            updateFormData={updateFormData}
          />
        );
      case 1:
        return (
          <GoalsVisionSection
            formData={formData}
            updateFormData={updateFormData}
          />
        );
      case 2:
        return (
          <TargetAudienceSection
            formData={formData}
            updateFormData={updateFormData}
          />
        );
      case 3:
        return (
          <BrandVoiceSection
            formData={formData}
            updateFormData={updateFormData}
          />
        );
      case 4:
        return (
          <DigitalPresenceSection
            formData={formData}
            updateFormData={updateFormData}
          />
        );
      case 5:
        return <FormSummary formData={formData} />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-center mb-4">
            Personal Brand Assessment
          </h1>
          <div className="flex justify-center space-x-4 mb-8">
            {sections.map((section, index) => (
              <button
                key={section.id}
                onClick={() => setCurrentSection(index)}
                className={`px-4 py-2 rounded ${
                  index === currentSection
                    ? "bg-blue-500 text-white"
                    : "bg-gray-200"
                }`}
              >
                {section.title}
              </button>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-8">
          {renderCurrentSection()}
        </div>

        <div className="flex justify-between mt-8">
          <button
            onClick={prevSection}
            disabled={currentSection === 0}
            className="px-4 py-2 bg-gray-500 text-white rounded disabled:opacity-50"
          >
            Previous
          </button>
          {currentSection < sections.length - 1 && (
            <button
              onClick={nextSection}
              className="px-4 py-2 bg-blue-500 text-white rounded"
            >
              Next
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
