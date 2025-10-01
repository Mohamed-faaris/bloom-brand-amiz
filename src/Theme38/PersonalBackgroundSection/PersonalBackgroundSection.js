import React from "react";
import { styles } from "./style.js";

const applyStyle = (style) => style;

export const PersonalBackgroundSection = ({ formData, updateFormData }) => {
  const updateAchievement = (index, value) => {
    const achievements = [...formData.achievements];
    achievements[index] = value;
    updateFormData({ achievements });
  };

  const updateSkill = (index, value) => {
    const skills = [...formData.skills];
    skills[index] = value;
    updateFormData({ skills });
  };

  const updateValue = (index, value) => {
    const values = [...formData.values];
    values[index] = value;
    updateFormData({ values });
  };

  return (
    <div style={applyStyle(styles.fadeIn)}>
      <div
        style={{
          ...applyStyle(styles.grid),
          ...applyStyle(styles.gridCols1),
          ...applyStyle(styles.gridCols2Md),
          ...applyStyle(styles.gap6),
        }}
      >
        <div style={applyStyle(styles.spaceY2)}>
          <label
            htmlFor="fullName"
            style={{
              ...applyStyle(styles.textSm),
              ...applyStyle(styles.fontMedium),
            }}
          >
            Full Name *
          </label>
          <input
            type="text"
            id="fullName"
            value={formData.fullName}
            onChange={(e) => updateFormData({ fullName: e.target.value })}
            placeholder="Enter your full name"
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
            htmlFor="preferredName"
            style={{
              ...applyStyle(styles.textSm),
              ...applyStyle(styles.fontMedium),
            }}
          >
            Preferred Name for Branding
          </label>
          <input
            type="text"
            id="preferredName"
            value={formData.preferredName}
            onChange={(e) => updateFormData({ preferredName: e.target.value })}
            placeholder="How would you like to be known?"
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
      </div>

      <div
        style={{
          ...applyStyle(styles.grid),
          ...applyStyle(styles.gridCols1),
          ...applyStyle(styles.gridCols2Md),
          ...applyStyle(styles.gap6),
        }}
      >
        <div style={applyStyle(styles.spaceY2)}>
          <label
            htmlFor="currentRole"
            style={{
              ...applyStyle(styles.textSm),
              ...applyStyle(styles.fontMedium),
            }}
          >
            Current Role / Title *
          </label>
          <input
            type="text"
            id="currentRole"
            value={formData.currentRole}
            onChange={(e) => updateFormData({ currentRole: e.target.value })}
            placeholder="e.g., Senior Marketing Manager"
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
            htmlFor="organization"
            style={{
              ...applyStyle(styles.textSm),
              ...applyStyle(styles.fontMedium),
            }}
          >
            Organization
          </label>
          <input
            type="text"
            id="organization"
            value={formData.organization}
            onChange={(e) => updateFormData({ organization: e.target.value })}
            placeholder="Company or organization name"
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
      </div>

      <div style={applyStyle(styles.spaceY4)}>
        <label
          style={{
            ...applyStyle(styles.textSm),
            ...applyStyle(styles.fontMedium),
          }}
        >
          Top 3 Career Achievements or Milestones
        </label>
        {formData.achievements.map((achievement, index) => (
          <input
            key={index}
            type="text"
            value={achievement}
            onChange={(e) => updateAchievement(index, e.target.value)}
            placeholder={`Achievement ${index + 1}`}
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
        ))}
      </div>

      <div style={applyStyle(styles.spaceY2)}>
        <label
          htmlFor="awards"
          style={{
            ...applyStyle(styles.textSm),
            ...applyStyle(styles.fontMedium),
          }}
        >
          Awards, Recognitions, or Media Mentions
        </label>
        <textarea
          id="awards"
          value={formData.awards}
          onChange={(e) => updateFormData({ awards: e.target.value })}
          placeholder="List any awards, recognitions, media features, or notable mentions..."
          style={{
            ...applyStyle(styles.minH100px),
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

      <div style={applyStyle(styles.spaceY4)}>
        <label
          style={{
            ...applyStyle(styles.textSm),
            ...applyStyle(styles.fontMedium),
          }}
        >
          Key Professional Skills or Expertise Areas
        </label>
        {formData.skills.map((skill, index) => (
          <input
            key={index}
            type="text"
            value={skill}
            onChange={(e) => updateSkill(index, e.target.value)}
            placeholder={`Skill ${index + 1}`}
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
        ))}
      </div>

      <div style={applyStyle(styles.spaceY4)}>
        <label
          style={{
            ...applyStyle(styles.textSm),
            ...applyStyle(styles.fontMedium),
          }}
        >
          Top 3 Personal Values or Guiding Principles
        </label>
        {formData.values.map((value, index) => (
          <input
            key={index}
            type="text"
            value={value}
            onChange={(e) => updateValue(index, e.target.value)}
            placeholder={`Value ${index + 1}`}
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
        ))}
      </div>
    </div>
  );
};
