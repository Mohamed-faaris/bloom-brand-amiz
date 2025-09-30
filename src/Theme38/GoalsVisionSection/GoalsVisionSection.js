import React from "react";

const aimOptions = [
  "Thought leadership",
  "Speaking opportunities",
  "Consulting / monetization",
  "Community building",
];

export const GoalsVisionSection = ({ formData, updateFormData }) => {
  const handleAimToggle = (aim) => {
    const currentAims = formData.aims || [];
    const updatedAims = currentAims.includes(aim)
      ? currentAims.filter((a) => a !== aim)
      : [...currentAims, aim];
    updateFormData({ aims: updatedAims });
  };

  return (
    <div className="space-y-8 fade-in">
      <div className="space-y-2">
        <label htmlFor="shortTermGoals" className="text-sm font-medium">
          What are your short-term goals (6–12 months) for your personal brand?
          *
        </label>
        <textarea
          id="shortTermGoals"
          value={formData.shortTermGoals}
          onChange={(e) => updateFormData({ shortTermGoals: e.target.value })}
          placeholder="Describe your short-term objectives, what you want to achieve in the next 6-12 months..."
          className="min-h-[120px] transition-all duration-300 focus:ring-2 focus:ring-primary/20 w-full px-3 py-2 border border-gray-300 rounded-md"
        />
      </div>

      <div className="space-y-2">
        <label htmlFor="longTermGoals" className="text-sm font-medium">
          What are your long-term goals (3–5 years)?
        </label>
        <textarea
          id="longTermGoals"
          value={formData.longTermGoals}
          onChange={(e) => updateFormData({ longTermGoals: e.target.value })}
          placeholder="Share your vision for where you want your personal brand to be in 3-5 years..."
          className="min-h-[120px] transition-all duration-300 focus:ring-2 focus:ring-primary/20 w-full px-3 py-2 border border-gray-300 rounded-md"
        />
      </div>

      <div className="space-y-2">
        <label htmlFor="audiencePerception" className="text-sm font-medium">
          How would you like your audience to perceive your personal brand?
        </label>
        <textarea
          id="audiencePerception"
          value={formData.audiencePerception}
          onChange={(e) =>
            updateFormData({ audiencePerception: e.target.value })
          }
          placeholder="Describe the perception, emotions, and thoughts you want people to have when they think of your brand..."
          className="min-h-[120px] transition-all duration-300 focus:ring-2 focus:ring-primary/20 w-full px-3 py-2 border border-gray-300 rounded-md"
        />
      </div>

      <div className="space-y-4">
        <label className="text-sm font-medium">
          Are you aiming for: (Select all that apply)
        </label>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {aimOptions.map((aim) => (
            <div key={aim} className="flex items-center space-x-3">
              <input
                type="checkbox"
                id={aim}
                checked={formData.aims?.includes(aim) || false}
                onChange={() => handleAimToggle(aim)}
                className="transition-all duration-200"
              />
              <label htmlFor={aim} className="text-sm cursor-pointer">
                {aim}
              </label>
            </div>
          ))}
        </div>

        <div className="space-y-2 mt-4">
          <label htmlFor="otherAims" className="text-sm font-medium">
            Other:
          </label>
          <input
            type="text"
            id="otherAims"
            value={formData.otherAims}
            onChange={(e) => updateFormData({ otherAims: e.target.value })}
            placeholder="Specify other aims or goals..."
            className="transition-all duration-300 focus:ring-2 focus:ring-primary/20 w-full px-3 py-2 border border-gray-300 rounded-md"
          />
        </div>
      </div>
    </div>
  );
};
