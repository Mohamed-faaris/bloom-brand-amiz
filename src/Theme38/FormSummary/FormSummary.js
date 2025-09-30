import React from "react";

export const FormSummary = ({ formData }) => {
  const handleDownloadSummary = () => {
    // Create a comprehensive summary
    const summary = `Personal Brand Assessment Summary

PERSONAL BACKGROUND
===================
Name: ${formData.fullName || "Not provided"}
Preferred Name: ${formData.preferredName || "Not provided"}
Current Role: ${formData.currentRole || "Not provided"}
Organization: ${formData.organization || "Not provided"}

Key Achievements:
${
  formData.achievements
    .filter((a) => a.trim())
    .map((a, i) => `${i + 1}. ${a}`)
    .join("\n") || "None provided"
}

Awards & Recognition:
${formData.awards || "None provided"}

Professional Skills:
${
  formData.skills
    .filter((s) => s.trim())
    .map((s, i) => `• ${s}`)
    .join("\n") || "None provided"
}

Core Values:
${
  formData.values
    .filter((v) => v.trim())
    .map((v, i) => `• ${v}`)
    .join("\n") || "None provided"
}

GOALS & VISION
==============
Short-term Goals (6-12 months):
${formData.shortTermGoals || "Not provided"}

Long-term Goals (3-5 years):
${formData.longTermGoals || "Not provided"}

Desired Audience Perception:
${formData.audiencePerception || "Not provided"}

Aims:
${formData.aims?.map((a) => `• ${a}`).join("\n") || "None selected"}
${formData.otherAims ? `• ${formData.otherAims}` : ""}

TARGET AUDIENCE
===============
Ideal Audience:
${formData.idealAudience || "Not provided"}

Desired Actions:
${formData.desiredActions || "Not provided"}

Role Models:
${formData.roleModels || "Not provided"}

Inspiration:
${formData.inspiration || "Not provided"}

BRAND VOICE & STYLE
==================
Personality Words:
${
  formData.personalityWords
    .filter((w) => w.trim())
    .map((w) => `• ${w}`)
    .join("\n") || "None provided"
}

Preferred Tone: ${formData.tone || "Not selected"}

Words to Avoid:
${formData.avoidWords || "None specified"}

Visual Preferences:
${formData.visualPreferences || "None specified"}

DIGITAL PRESENCE
================
Active Platforms:
${formData.platforms?.map((p) => `• ${p}`).join("\n") || "None selected"}

Website: ${formData.website || "Not provided"}

Current Challenges:
${formData.challenges || "None specified"}

Highlights:
${formData.highlights || "None specified"}

Generated on: ${new Date().toLocaleDateString()}`;

    // Create and download the file
    const blob = new Blob([summary], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `personal-brand-assessment-${
      formData.fullName?.replace(/\s+/g, "-").toLowerCase() || "summary"
    }.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-8 fade-in">
      <div className="text-center space-y-4">
        <div className="flex justify-center">
          <div className="p-4 bg-green-100 rounded-full">
            <span className="text-2xl">⭐</span>
          </div>
        </div>
        <h2 className="text-2xl font-bold text-gray-900">
          Assessment Complete!
        </h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Congratulations! You've completed your personal brand assessment.
          Below is a summary of your responses that will help guide your brand
          development journey.
        </p>
      </div>

      <div className="grid gap-6">
        {/* Personal Background Summary */}
        <div className="border rounded-lg p-6 shadow-sm">
          <h3 className="text-lg font-semibold mb-4">Personal Background</h3>
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div>
                <span className="font-medium">Name:</span>{" "}
                {formData.fullName || "Not provided"}
              </div>
              <div>
                <span className="font-medium">Role:</span>{" "}
                {formData.currentRole || "Not provided"}
              </div>
            </div>
            {formData.values.filter((v) => v.trim()).length > 0 && (
              <div>
                <span className="font-medium text-sm">Core Values:</span>
                <div className="flex flex-wrap gap-2 mt-2">
                  {formData.values
                    .filter((v) => v.trim())
                    .map((value, index) => (
                      <span
                        key={index}
                        className="px-2 py-1 bg-gray-200 rounded"
                      >
                        {value}
                      </span>
                    ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Goals Summary */}
        <div className="border rounded-lg p-6 shadow-sm">
          <h3 className="text-lg font-semibold mb-4">Goals & Vision</h3>
          <div className="space-y-4">
            {formData.shortTermGoals && (
              <div>
                <span className="font-medium text-sm">Short-term Goals:</span>
                <p className="text-sm text-gray-600 mt-1">
                  {formData.shortTermGoals}
                </p>
              </div>
            )}
            {formData.aims && formData.aims.length > 0 && (
              <div>
                <span className="font-medium text-sm">Aims:</span>
                <div className="flex flex-wrap gap-2 mt-2">
                  {formData.aims.map((aim, index) => (
                    <span key={index} className="px-2 py-1 border rounded">
                      {aim}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Brand Voice Summary */}
        <div className="border rounded-lg p-6 shadow-sm">
          <h3 className="text-lg font-semibold mb-4">Brand Voice & Style</h3>
          <div className="space-y-4">
            {formData.personalityWords.filter((w) => w.trim()).length > 0 && (
              <div>
                <span className="font-medium text-sm">Personality:</span>
                <div className="flex flex-wrap gap-2 mt-2">
                  {formData.personalityWords
                    .filter((w) => w.trim())
                    .map((word, index) => (
                      <span
                        key={index}
                        className="px-2 py-1 bg-blue-100 text-blue-800 rounded"
                      >
                        {word}
                      </span>
                    ))}
                </div>
              </div>
            )}
            {formData.tone && (
              <div>
                <span className="font-medium text-sm">Tone:</span>
                <span className="ml-2 px-2 py-1 bg-gray-200 rounded">
                  {formData.tone}
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Digital Presence Summary */}
        <div className="border rounded-lg p-6 shadow-sm">
          <h3 className="text-lg font-semibold mb-4">Digital Presence</h3>
          <div className="space-y-4">
            {formData.platforms && formData.platforms.length > 0 && (
              <div>
                <span className="font-medium text-sm">Active Platforms:</span>
                <div className="flex flex-wrap gap-2 mt-2">
                  {formData.platforms.map((platform, index) => (
                    <span key={index} className="px-2 py-1 border rounded">
                      {platform}
                    </span>
                  ))}
                </div>
              </div>
            )}
            {formData.website && (
              <div>
                <span className="font-medium text-sm">Website:</span>
                <p className="text-sm text-gray-600 mt-1">{formData.website}</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-6">
        <button
          onClick={handleDownloadSummary}
          className="flex items-center space-x-2 bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded shadow"
        >
          <span>⬇️</span>
          <span>Download Summary</span>
        </button>

        <button
          className="flex items-center space-x-2 border px-4 py-2 rounded"
          onClick={() => {
            if (navigator.share) {
              navigator.share({
                title: "Personal Brand Assessment Complete",
                text: "I just completed my personal brand assessment!",
                url: window.location.href,
              });
            }
          }}
        >
          <span>📤</span>
          <span>Share Achievement</span>
        </button>
      </div>
    </div>
  );
};
