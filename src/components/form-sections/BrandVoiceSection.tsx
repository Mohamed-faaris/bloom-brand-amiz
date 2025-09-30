import React from 'react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { FormData } from '../PersonalBrandForm';

interface BrandVoiceSectionProps {
  formData: FormData;
  updateFormData: (updates: Partial<FormData>) => void;
}

const toneOptions = [
  'Formal',
  'Conversational',
  'Witty',
  'Authoritative',
  'Inspiring',
  'Friendly',
  'Professional',
  'Casual',
  'Empathetic',
  'Direct',
];

export const BrandVoiceSection: React.FC<BrandVoiceSectionProps> = ({
  formData,
  updateFormData,
}) => {
  const updatePersonalityWord = (index: number, value: string) => {
    const personalityWords = [...formData.personalityWords];
    personalityWords[index] = value;
    updateFormData({ personalityWords });
  };

  return (
    <div className="space-y-8 fade-in">
      <div className="space-y-4">
        <Label className="text-sm font-medium">
          Describe yourself in 3–5 words: *
        </Label>
        <p className="text-sm text-muted-foreground">
          Choose words that capture your personality and professional essence
        </p>
        {formData.personalityWords.map((word, index) => (
          <Input
            key={index}
            value={word}
            onChange={(e) => updatePersonalityWord(index, e.target.value)}
            placeholder={`Word ${index + 1} (e.g., innovative, strategic, authentic)`}
            className="transition-all duration-300 focus:ring-2 focus:ring-primary/20"
          />
        ))}
      </div>

      <div className="space-y-2">
        <Label htmlFor="tone" className="text-sm font-medium">
          Preferred tone for your brand?
        </Label>
        <Select value={formData.tone} onValueChange={(value) => updateFormData({ tone: value })}>
          <SelectTrigger className="transition-all duration-300 focus:ring-2 focus:ring-primary/20">
            <SelectValue placeholder="Select your preferred communication tone" />
          </SelectTrigger>
          <SelectContent>
            {toneOptions.map((tone) => (
              <SelectItem key={tone} value={tone.toLowerCase()}>
                {tone}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="avoidWords" className="text-sm font-medium">
          Any words or phrases to avoid in your communication?
        </Label>
        <Textarea
          id="avoidWords"
          value={formData.avoidWords}
          onChange={(e) => updateFormData({ avoidWords: e.target.value })}
          placeholder="List any words, phrases, or communication styles you want to avoid in your brand messaging..."
          className="min-h-[100px] transition-all duration-300 focus:ring-2 focus:ring-primary/20"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="visualPreferences" className="text-sm font-medium">
          Any visual preferences?
        </Label>
        <p className="text-sm text-muted-foreground mb-3">
          Colors, fonts, design style, images, photography style, etc.
        </p>
        <Textarea
          id="visualPreferences"
          value={formData.visualPreferences}
          onChange={(e) => updateFormData({ visualPreferences: e.target.value })}
          placeholder="Describe your visual preferences: color schemes (e.g., modern blues, warm earth tones), design style (minimalist, bold, elegant), photography style..."
          className="min-h-[120px] transition-all duration-300 focus:ring-2 focus:ring-primary/20"
        />
      </div>
    </div>
  );
};