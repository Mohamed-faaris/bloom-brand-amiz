import React from "react";
import { styles } from "./style.js";

const applyStyle = (style) => style;

export const TargetAudienceSection = ({ formData, updateFormData }) => {
  return (
    <div style={applyStyle(styles.fadeIn)}>
      <div style={applyStyle(styles.spaceY2)}>
        <label
          htmlFor="idealAudience"
          style={{
            ...applyStyle(styles.textSm),
            ...applyStyle(styles.fontMedium),
          }}
        >
          Who is your ideal audience? *
        </label>
        <p
          style={{
            ...applyStyle(styles.textSm),
            ...applyStyle(styles.textGray600),
            ...applyStyle(styles.mb3),
          }}
        >
          Consider age, industry, location, interests, career level, and other
          demographics
        </p>
        <textarea
          id="idealAudience"
          value={formData.idealAudience}
          onChange={(e) => updateFormData({ idealAudience: e.target.value })}
          placeholder="Describe your ideal audience in detail: age range, industry, job titles, interests, pain points, goals..."
          style={{
            ...applyStyle(styles.minH140px),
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
          htmlFor="desiredActions"
          style={{
            ...applyStyle(styles.textSm),
            ...applyStyle(styles.fontMedium),
          }}
        >
          What do you want your audience to do after engaging with your brand?
        </label>
        <p
          style={{
            ...applyStyle(styles.textSm),
            ...applyStyle(styles.textGray600),
            ...applyStyle(styles.mb3),
          }}
        >
          Examples: follow, hire, collaborate, consume content, share, refer,
          etc.
        </p>
        <textarea
          id="desiredActions"
          value={formData.desiredActions}
          onChange={(e) => updateFormData({ desiredActions: e.target.value })}
          placeholder="List the specific actions you want your audience to take: follow on social media, sign up for newsletter, hire for consulting..."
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
          htmlFor="roleModels"
          style={{
            ...applyStyle(styles.textSm),
            ...applyStyle(styles.fontMedium),
          }}
        >
          Who are your peers or role models in your industry?
        </label>
        <textarea
          id="roleModels"
          value={formData.roleModels}
          onChange={(e) => updateFormData({ roleModels: e.target.value })}
          placeholder="List people in your industry who you look up to, compete with, or consider peers..."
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
          htmlFor="inspiration"
          style={{
            ...applyStyle(styles.textSm),
            ...applyStyle(styles.fontMedium),
          }}
        >
          What content or personalities do you admire or want to emulate?
        </label>
        <textarea
          id="inspiration"
          value={formData.inspiration}
          onChange={(e) => updateFormData({ inspiration: e.target.value })}
          placeholder="Describe the content styles, personalities, brands, or approaches that inspire you and align with your vision..."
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
