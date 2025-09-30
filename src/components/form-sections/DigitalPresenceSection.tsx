import React from 'react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { FormData } from '../PersonalBrandForm';

interface DigitalPresenceSectionProps {
  formData: FormData;
  updateFormData: (updates: Partial<FormData>) => void;
}

const platformOptions = [
  'LinkedIn',
  'Twitter/X',
  'Instagram',
  'Facebook',
  'YouTube',
  'TikTok',
  'Medium',
  'Substack',
  'Personal Blog',
  'Podcast',
  'GitHub',
  'Behance',
  'Dribbble',
];

export const DigitalPresenceSection: React.FC<DigitalPresenceSectionProps> = ({
  formData,
  updateFormData,
}) => {
  const handlePlatformToggle = (platform: string) => {
    const currentPlatforms = formData.platforms || [];
    const updatedPlatforms = currentPlatforms.includes(platform)
      ? currentPlatforms.filter(p => p !== platform)
      : [...currentPlatforms, platform];
    updateFormData({ platforms: updatedPlatforms });
  };

  return (
    <div className="space-y-8 fade-in">
      <div className="space-y-4">
        <Label className="text-sm font-medium">
          Which social media platforms are you currently active on?
        </Label>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {platformOptions.map((platform) => (
            <div key={platform} className="flex items-center space-x-3">
              <Checkbox
                id={platform}
                checked={formData.platforms?.includes(platform) || false}
                onCheckedChange={() => handlePlatformToggle(platform)}
                className="transition-all duration-200"
              />
              <Label htmlFor={platform} className="text-sm cursor-pointer">
                {platform}
              </Label>
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="website" className="text-sm font-medium">
          What is your website/blog URL (if any)?
        </Label>
        <Input
          id="website"
          value={formData.website}
          onChange={(e) => updateFormData({ website: e.target.value })}
          placeholder="https://yourwebsite.com"
          className="transition-all duration-300 focus:ring-2 focus:ring-primary/20"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="challenges" className="text-sm font-medium">
          Current pain points or challenges with your online presence:
        </Label>
        <Textarea
          id="challenges"
          value={formData.challenges}
          onChange={(e) => updateFormData({ challenges: e.target.value })}
          placeholder="Describe any challenges you're facing: lack of engagement, inconsistent posting, unclear messaging, limited reach..."
          className="min-h-[120px] transition-all duration-300 focus:ring-2 focus:ring-primary/20"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="highlights" className="text-sm font-medium">
          Any campaigns, content, or achievements you want highlighted first?
        </Label>
        <Textarea
          id="highlights"
          value={formData.highlights}
          onChange={(e) => updateFormData({ highlights: e.target.value })}
          placeholder="List any successful campaigns, viral content, major achievements, or standout pieces you want to emphasize..."
          className="min-h-[120px] transition-all duration-300 focus:ring-2 focus:ring-primary/20"
        />
      </div>
    </div>
  );
};