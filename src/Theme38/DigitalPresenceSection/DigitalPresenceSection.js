import React from "react";
import { styles } from "./style.js";

const applyStyle = (style) => style;

const platformOptions = [
  "LinkedIn",
  "Twitter/X",
  "Instagram",
  "Facebook",
  "YouTube",
  "TikTok",
  "Medium",
  "Substack",
  "Personal Blog",
  "Podcast",
  "GitHub",
  "Behance",
  "Dribbble",
];

export const DigitalPresenceSection = ({ formData, updateFormData }) => {
  const handlePlatformToggle = (platform) => {
    const currentPlatforms = formData.platforms || [];
    const updatedPlatforms = currentPlatforms.includes(platform)
      ? currentPlatforms.filter((p) => p !== platform)
      : [...currentPlatforms, platform];
    updateFormData({ platforms: updatedPlatforms });
  };

  return (
    <div style={applyStyle(styles.fadeIn)}>
      <div style={applyStyle(styles.spaceY4)}>
        <label
          style={{
            ...applyStyle(styles.textSm),
            ...applyStyle(styles.fontMedium),
          }}
        >
          Which social media platforms are you currently active on?
        </label>
        <div
          style={{
            ...applyStyle(styles.grid),
            ...applyStyle(styles.gridCols2),
            ...applyStyle(styles.gap4),
          }}
        >
          {platformOptions.map((platform) => (
            <div
              key={platform}
              style={{
                ...applyStyle(styles.flex),
                ...applyStyle(styles.itemsCenter),
                ...applyStyle(styles.spaceX3),
              }}
            >
              <input
                type="checkbox"
                id={platform}
                checked={formData.platforms?.includes(platform) || false}
                onChange={() => handlePlatformToggle(platform)}
                style={{
                  ...applyStyle(styles.transitionAll),
                  ...applyStyle(styles.duration200),
                }}
              />
              <label
                htmlFor={platform}
                style={{
                  ...applyStyle(styles.textSm),
                  ...applyStyle(styles.cursorPointer),
                }}
              >
                {platform}
              </label>
            </div>
          ))}
        </div>
      </div>

      <div style={applyStyle(styles.spaceY2)}>
        <label
          htmlFor="website"
          style={{
            ...applyStyle(styles.textSm),
            ...applyStyle(styles.fontMedium),
          }}
        >
          What is your website/blog URL (if any)?
        </label>
        <input
          type="text"
          id="website"
          value={formData.website}
          onChange={(e) => updateFormData({ website: e.target.value })}
          placeholder="https://yourwebsite.com"
          style={{
            ...applyStyle(styles.transitionAll),
            ...applyStyle(styles.duration300),
            ...applyStyle(styles.wFull),
            ...applyStyle(styles.px3),
            ...applyStyle(styles.py2),
            ...applyStyle(styles.border),
            ...applyStyle(styles.borderGray300),
            ...applyStyle(styles.roundedMd),
          }}
        />
      </div>

      <div style={applyStyle(styles.spaceY2)}>
        <label
          htmlFor="challenges"
          style={{
            ...applyStyle(styles.textSm),
            ...applyStyle(styles.fontMedium),
          }}
        >
          Current pain points or challenges with your online presence:
        </label>
        <textarea
          id="challenges"
          value={formData.challenges}
          onChange={(e) => updateFormData({ challenges: e.target.value })}
          placeholder="Describe any challenges you're facing: lack of engagement, inconsistent posting, unclear messaging, limited reach..."
          style={{
            ...applyStyle(styles.minH120px),
            ...applyStyle(styles.transitionAll),
            ...applyStyle(styles.duration300),
            ...applyStyle(styles.wFull),
            ...applyStyle(styles.px3),
            ...applyStyle(styles.py2),
            ...applyStyle(styles.border),
            ...applyStyle(styles.borderGray300),
            ...applyStyle(styles.roundedMd),
          }}
        />
      </div>

      <div style={applyStyle(styles.spaceY2)}>
        <label
          htmlFor="highlights"
          style={{
            ...applyStyle(styles.textSm),
            ...applyStyle(styles.fontMedium),
          }}
        >
          Any campaigns, content, or achievements you want highlighted first?
        </label>
        <textarea
          id="highlights"
          value={formData.highlights}
          onChange={(e) => updateFormData({ highlights: e.target.value })}
          placeholder="List any successful campaigns, viral content, major achievements, or standout pieces you want to emphasize..."
          style={{
            ...applyStyle(styles.minH120px),
            ...applyStyle(styles.transitionAll),
            ...applyStyle(styles.duration300),
            ...applyStyle(styles.wFull),
            ...applyStyle(styles.px3),
            ...applyStyle(styles.py2),
            ...applyStyle(styles.border),
            ...applyStyle(styles.borderGray300),
            ...applyStyle(styles.roundedMd),
          }}
        />
      </div>
    </div>
  );
};
