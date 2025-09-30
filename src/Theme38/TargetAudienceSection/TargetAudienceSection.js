import React from "react";

export const TargetAudienceSection = ({ formData, updateFormData }) => {
  return (
    <div className="space-y-8 fade-in">
      <div className="space-y-2">
        <label htmlFor="idealAudience" className="text-sm font-medium">
          Who is your ideal audience? *
        </label>
        <p className="text-sm text-gray-600 mb-3">
          Consider age, industry, location, interests, career level, and other
          demographics
        </p>
        <textarea
          id="idealAudience"
          value={formData.idealAudience}
          onChange={(e) => updateFormData({ idealAudience: e.target.value })}
          placeholder="Describe your ideal audience in detail: age range, industry, job titles, interests, pain points, goals..."
          className="min-h-[140px] transition-all duration-300 focus:ring-2 focus:ring-primary/20 w-full px-3 py-2 border border-gray-300 rounded-md"
        />
      </div>

      <div className="space-y-2">
        <label htmlFor="desiredActions" className="text-sm font-medium">
          What do you want your audience to do after engaging with your brand?
        </label>
        <p className="text-sm text-gray-600 mb-3">
          Examples: follow, hire, collaborate, consume content, share, refer,
          etc.
        </p>
        <textarea
          id="desiredActions"
          value={formData.desiredActions}
          onChange={(e) => updateFormData({ desiredActions: e.target.value })}
          placeholder="List the specific actions you want your audience to take: follow on social media, sign up for newsletter, hire for consulting..."
          className="min-h-[120px] transition-all duration-300 focus:ring-2 focus:ring-primary/20 w-full px-3 py-2 border border-gray-300 rounded-md"
        />
      </div>

      <div className="space-y-2">
        <label htmlFor="roleModels" className="text-sm font-medium">
          Who are your peers or role models in your industry?
        </label>
        <textarea
          id="roleModels"
          value={formData.roleModels}
          onChange={(e) => updateFormData({ roleModels: e.target.value })}
          placeholder="List people in your industry who you look up to, compete with, or consider peers..."
          className="min-h-[120px] transition-all duration-300 focus:ring-2 focus:ring-primary/20 w-full px-3 py-2 border border-gray-300 rounded-md"
        />
      </div>

      <div className="space-y-2">
        <label htmlFor="inspiration" className="text-sm font-medium">
          What content or personalities do you admire or want to emulate?
        </label>
        <textarea
          id="inspiration"
          value={formData.inspiration}
          onChange={(e) => updateFormData({ inspiration: e.target.value })}
          placeholder="Describe the content styles, personalities, brands, or approaches that inspire you and align with your vision..."
          className="min-h-[120px] transition-all duration-300 focus:ring-2 focus:ring-primary/20 w-full px-3 py-2 border border-gray-300 rounded-md"
        />
      </div>
    </div>
  );
};
