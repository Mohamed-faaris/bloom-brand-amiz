import React from "react";

export const PersonalBackgroundSection = ({ formData, updateFormData }) => {
  const updateAchievement = (index, value) => {
    const achievements = [...formData.achievements];
    achievements[index] = value;
    updateFormData({ achievements });
  };

  const updateSkill = (index, value) => {
    const skills = [...formData.skills];
    skills[index] = value;
    updateFormData({ skills });
  };

  const updateValue = (index, value) => {
    const values = [...formData.values];
    values[index] = value;
    updateFormData({ values });
  };

  return (
    <div className="space-y-8 fade-in">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label htmlFor="fullName" className="text-sm font-medium">
            Full Name *
          </label>
          <input
            type="text"
            id="fullName"
            value={formData.fullName}
            onChange={(e) => updateFormData({ fullName: e.target.value })}
            placeholder="Enter your full name"
            className="transition-all duration-300 focus:ring-2 focus:ring-primary/20 w-full px-3 py-2 border border-gray-300 rounded-md"
          />
        </div>

        <div className="space-y-2">
          <label htmlFor="preferredName" className="text-sm font-medium">
            Preferred Name for Branding
          </label>
          <input
            type="text"
            id="preferredName"
            value={formData.preferredName}
            onChange={(e) => updateFormData({ preferredName: e.target.value })}
            placeholder="How would you like to be known?"
            className="transition-all duration-300 focus:ring-2 focus:ring-primary/20 w-full px-3 py-2 border border-gray-300 rounded-md"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label htmlFor="currentRole" className="text-sm font-medium">
            Current Role / Title *
          </label>
          <input
            type="text"
            id="currentRole"
            value={formData.currentRole}
            onChange={(e) => updateFormData({ currentRole: e.target.value })}
            placeholder="e.g., Senior Marketing Manager"
            className="transition-all duration-300 focus:ring-2 focus:ring-primary/20 w-full px-3 py-2 border border-gray-300 rounded-md"
          />
        </div>

        <div className="space-y-2">
          <label htmlFor="organization" className="text-sm font-medium">
            Organization
          </label>
          <input
            type="text"
            id="organization"
            value={formData.organization}
            onChange={(e) => updateFormData({ organization: e.target.value })}
            placeholder="Company or organization name"
            className="transition-all duration-300 focus:ring-2 focus:ring-primary/20 w-full px-3 py-2 border border-gray-300 rounded-md"
          />
        </div>
      </div>

      <div className="space-y-4">
        <label className="text-sm font-medium">
          Top 3 Career Achievements or Milestones
        </label>
        {formData.achievements.map((achievement, index) => (
          <input
            key={index}
            type="text"
            value={achievement}
            onChange={(e) => updateAchievement(index, e.target.value)}
            placeholder={`Achievement ${index + 1}`}
            className="transition-all duration-300 focus:ring-2 focus:ring-primary/20 w-full px-3 py-2 border border-gray-300 rounded-md"
          />
        ))}
      </div>

      <div className="space-y-2">
        <label htmlFor="awards" className="text-sm font-medium">
          Awards, Recognitions, or Media Mentions
        </label>
        <textarea
          id="awards"
          value={formData.awards}
          onChange={(e) => updateFormData({ awards: e.target.value })}
          placeholder="List any awards, recognitions, media features, or notable mentions..."
          className="min-h-[100px] transition-all duration-300 focus:ring-2 focus:ring-primary/20 w-full px-3 py-2 border border-gray-300 rounded-md"
        />
      </div>

      <div className="space-y-4">
        <label className="text-sm font-medium">
          Key Professional Skills or Expertise Areas
        </label>
        {formData.skills.map((skill, index) => (
          <input
            key={index}
            type="text"
            value={skill}
            onChange={(e) => updateSkill(index, e.target.value)}
            placeholder={`Skill ${index + 1}`}
            className="transition-all duration-300 focus:ring-2 focus:ring-primary/20 w-full px-3 py-2 border border-gray-300 rounded-md"
          />
        ))}
      </div>

      <div className="space-y-4">
        <label className="text-sm font-medium">
          Top 3 Personal Values or Guiding Principles
        </label>
        {formData.values.map((value, index) => (
          <input
            key={index}
            type="text"
            value={value}
            onChange={(e) => updateValue(index, e.target.value)}
            placeholder={`Value ${index + 1}`}
            className="transition-all duration-300 focus:ring-2 focus:ring-primary/20 w-full px-3 py-2 border border-gray-300 rounded-md"
          />
        ))}
      </div>
    </div>
  );
};
