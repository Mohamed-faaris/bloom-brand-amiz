import React from 'react';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { FormData } from '../PersonalBrandForm';

interface GoalsVisionSectionProps {
  formData: FormData;
  updateFormData: (updates: Partial<FormData>) => void;
}

const aimOptions = [
  'Thought leadership',
  'Speaking opportunities',
  'Consulting / monetization',
  'Community building',
];

export const GoalsVisionSection: React.FC<GoalsVisionSectionProps> = ({
  formData,
  updateFormData,
}) => {
  const handleAimToggle = (aim: string) => {
    const currentAims = formData.aims || [];
    const updatedAims = currentAims.includes(aim)
      ? currentAims.filter(a => a !== aim)
      : [...currentAims, aim];
    updateFormData({ aims: updatedAims });
  };

  return (
    <div className="space-y-8 fade-in">
      <div className="space-y-2">
        <Label htmlFor="shortTermGoals" className="text-sm font-medium">
          What are your short-term goals (6–12 months) for your personal brand? *
        </Label>
        <Textarea
          id="shortTermGoals"
          value={formData.shortTermGoals}
          onChange={(e) => updateFormData({ shortTermGoals: e.target.value })}
          placeholder="Describe your short-term objectives, what you want to achieve in the next 6-12 months..."
          className="min-h-[120px] transition-all duration-300 focus:ring-2 focus:ring-primary/20"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="longTermGoals" className="text-sm font-medium">
          What are your long-term goals (3–5 years)?
        </Label>
        <Textarea
          id="longTermGoals"
          value={formData.longTermGoals}
          onChange={(e) => updateFormData({ longTermGoals: e.target.value })}
          placeholder="Share your vision for where you want your personal brand to be in 3-5 years..."
          className="min-h-[120px] transition-all duration-300 focus:ring-2 focus:ring-primary/20"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="audiencePerception" className="text-sm font-medium">
          How would you like your audience to perceive your personal brand?
        </Label>
        <Textarea
          id="audiencePerception"
          value={formData.audiencePerception}
          onChange={(e) => updateFormData({ audiencePerception: e.target.value })}
          placeholder="Describe the perception, emotions, and thoughts you want people to have when they think of your brand..."
          className="min-h-[120px] transition-all duration-300 focus:ring-2 focus:ring-primary/20"
        />
      </div>

      <div className="space-y-4">
        <Label className="text-sm font-medium">
          Are you aiming for: (Select all that apply)
        </Label>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {aimOptions.map((aim) => (
            <div key={aim} className="flex items-center space-x-3">
              <Checkbox
                id={aim}
                checked={formData.aims?.includes(aim) || false}
                onCheckedChange={() => handleAimToggle(aim)}
                className="transition-all duration-200"
              />
              <Label htmlFor={aim} className="text-sm cursor-pointer">
                {aim}
              </Label>
            </div>
          ))}
        </div>
        
        <div className="space-y-2 mt-4">
          <Label htmlFor="otherAims" className="text-sm font-medium">
            Other:
          </Label>
          <Input
            id="otherAims"
            value={formData.otherAims}
            onChange={(e) => updateFormData({ otherAims: e.target.value })}
            placeholder="Specify other aims or goals..."
            className="transition-all duration-300 focus:ring-2 focus:ring-primary/20"
          />
        </div>
      </div>
    </div>
  );
};