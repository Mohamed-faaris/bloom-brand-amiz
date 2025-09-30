import React from 'react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { FormData } from '../PersonalBrandForm';

interface PersonalBackgroundSectionProps {
  formData: FormData;
  updateFormData: (updates: Partial<FormData>) => void;
}

export const PersonalBackgroundSection: React.FC<PersonalBackgroundSectionProps> = ({
  formData,
  updateFormData,
}) => {
  const updateAchievement = (index: number, value: string) => {
    const achievements = [...formData.achievements];
    achievements[index] = value;
    updateFormData({ achievements });
  };

  const updateSkill = (index: number, value: string) => {
    const skills = [...formData.skills];
    skills[index] = value;
    updateFormData({ skills });
  };

  const updateValue = (index: number, value: string) => {
    const values = [...formData.values];
    values[index] = value;
    updateFormData({ values });
  };

  return (
    <div className="space-y-8 fade-in">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <Label htmlFor="fullName" className="text-sm font-medium">
            Full Name *
          </Label>
          <Input
            id="fullName"
            value={formData.fullName}
            onChange={(e) => updateFormData({ fullName: e.target.value })}
            placeholder="Enter your full name"
            className="transition-all duration-300 focus:ring-2 focus:ring-primary/20"
          />
        </div>
        
        <div className="space-y-2">
          <Label htmlFor="preferredName" className="text-sm font-medium">
            Preferred Name for Branding
          </Label>
          <Input
            id="preferredName"
            value={formData.preferredName}
            onChange={(e) => updateFormData({ preferredName: e.target.value })}
            placeholder="How would you like to be known?"
            className="transition-all duration-300 focus:ring-2 focus:ring-primary/20"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <Label htmlFor="currentRole" className="text-sm font-medium">
            Current Role / Title *
          </Label>
          <Input
            id="currentRole"
            value={formData.currentRole}
            onChange={(e) => updateFormData({ currentRole: e.target.value })}
            placeholder="e.g., Senior Marketing Manager"
            className="transition-all duration-300 focus:ring-2 focus:ring-primary/20"
          />
        </div>
        
        <div className="space-y-2">
          <Label htmlFor="organization" className="text-sm font-medium">
            Organization
          </Label>
          <Input
            id="organization"
            value={formData.organization}
            onChange={(e) => updateFormData({ organization: e.target.value })}
            placeholder="Company or organization name"
            className="transition-all duration-300 focus:ring-2 focus:ring-primary/20"
          />
        </div>
      </div>

      <div className="space-y-4">
        <Label className="text-sm font-medium">
          Top 3 Career Achievements or Milestones
        </Label>
        {formData.achievements.map((achievement, index) => (
          <Input
            key={index}
            value={achievement}
            onChange={(e) => updateAchievement(index, e.target.value)}
            placeholder={`Achievement ${index + 1}`}
            className="transition-all duration-300 focus:ring-2 focus:ring-primary/20"
          />
        ))}
      </div>

      <div className="space-y-2">
        <Label htmlFor="awards" className="text-sm font-medium">
          Awards, Recognitions, or Media Mentions
        </Label>
        <Textarea
          id="awards"
          value={formData.awards}
          onChange={(e) => updateFormData({ awards: e.target.value })}
          placeholder="List any awards, recognitions, media features, or notable mentions..."
          className="min-h-[100px] transition-all duration-300 focus:ring-2 focus:ring-primary/20"
        />
      </div>

      <div className="space-y-4">
        <Label className="text-sm font-medium">
          Key Professional Skills or Expertise Areas
        </Label>
        {formData.skills.map((skill, index) => (
          <Input
            key={index}
            value={skill}
            onChange={(e) => updateSkill(index, e.target.value)}
            placeholder={`Skill ${index + 1}`}
            className="transition-all duration-300 focus:ring-2 focus:ring-primary/20"
          />
        ))}
      </div>

      <div className="space-y-4">
        <Label className="text-sm font-medium">
          Top 3 Personal Values or Guiding Principles
        </Label>
        {formData.values.map((value, index) => (
          <Input
            key={index}
            value={value}
            onChange={(e) => updateValue(index, e.target.value)}
            placeholder={`Value ${index + 1}`}
            className="transition-all duration-300 focus:ring-2 focus:ring-primary/20"
          />
        ))}
      </div>
    </div>
  );
};