import React from "react";

const toneOptions = [
  "Formal",
  "Conversational",
  "Witty",
  "Authoritative",
  "Inspiring",
  "Friendly",
  "Professional",
  "Casual",
  "Empathetic",
  "Direct",
];

export const BrandVoiceSection = ({ formData, updateFormData }) => {
  const updatePersonalityWord = (index, value) => {
    const personalityWords = [...formData.personalityWords];
    personalityWords[index] = value;
    updateFormData({ personalityWords });
  };

  return (
    <div className="space-y-8 fade-in">
      <div className="space-y-4">
        <label className="text-sm font-medium">
          Describe yourself in 3–5 words: *
        </label>
        <p className="text-sm text-muted-foreground">
          Choose words that capture your personality and professional essence
        </p>
        {formData.personalityWords.map((word, index) => (
          <input
            key={index}
            type="text"
            value={word}
            onChange={(e) => updatePersonalityWord(index, e.target.value)}
            placeholder={`Word ${
              index + 1
            } (e.g., innovative, strategic, authentic)`}
            className="transition-all duration-300 focus:ring-2 focus:ring-primary/20 w-full px-3 py-2 border border-gray-300 rounded-md"
          />
        ))}
      </div>

      <div className="space-y-2">
        <label htmlFor="tone" className="text-sm font-medium">
          Preferred tone for your brand?
        </label>
        <select
          id="tone"
          value={formData.tone}
          onChange={(e) => updateFormData({ tone: e.target.value })}
          className="transition-all duration-300 focus:ring-2 focus:ring-primary/20 w-full px-3 py-2 border border-gray-300 rounded-md"
        >
          <option value="">Select your preferred communication tone</option>
          {toneOptions.map((tone) => (
            <option key={tone} value={tone.toLowerCase()}>
              {tone}
            </option>
          ))}
        </select>
      </div>

      <div className="space-y-2">
        <label htmlFor="avoidWords" className="text-sm font-medium">
          Any words or phrases to avoid in your communication?
        </label>
        <textarea
          id="avoidWords"
          value={formData.avoidWords}
          onChange={(e) => updateFormData({ avoidWords: e.target.value })}
          placeholder="List any words, phrases, or communication styles you want to avoid in your brand messaging..."
          className="min-h-[100px] transition-all duration-300 focus:ring-2 focus:ring-primary/20 w-full px-3 py-2 border border-gray-300 rounded-md"
        />
      </div>

      <div className="space-y-2">
        <label htmlFor="visualPreferences" className="text-sm font-medium">
          Any visual preferences?
        </label>
        <p className="text-sm text-muted-foreground mb-3">
          Colors, fonts, design style, images, photography style, etc.
        </p>
        <textarea
          id="visualPreferences"
          value={formData.visualPreferences}
          onChange={(e) =>
            updateFormData({ visualPreferences: e.target.value })
          }
          placeholder="Describe your visual preferences: color schemes (e.g., modern blues, warm earth tones), design style (minimalist, bold, elegant), photography style..."
          className="min-h-[120px] transition-all duration-300 focus:ring-2 focus:ring-primary/20 w-full px-3 py-2 border border-gray-300 rounded-md"
        />
      </div>
    </div>
  );
};
