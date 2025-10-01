import React from "react";
import { styles } from "./style.js";

const aimOptions = [
  "Thought leadership",
  "Speaking opportunities",
  "Consulting / monetization",
  "Community building",
];

const applyStyle = (style) => style;

export const GoalsVisionSection = ({ formData, updateFormData }) => {
  const handleAimToggle = (aim) => {
    const currentAims = formData.aims || [];
    const updatedAims = currentAims.includes(aim)
      ? currentAims.filter((a) => a !== aim)
      : [...currentAims, aim];
    updateFormData({ aims: updatedAims });
  };

  return (
    <div style={applyStyle(styles.fadeIn)}>
      <div style={applyStyle(styles.spaceY2)}>
        <label
          htmlFor="shortTermGoals"
          style={{
            ...applyStyle(styles.textSm),
            ...applyStyle(styles.fontMedium),
          }}
        >
          What are your short-term goals (6–12 months) for your personal brand?
          *
        </label>
        <textarea
          id="shortTermGoals"
          value={formData.shortTermGoals}
          onChange={(e) => updateFormData({ shortTermGoals: e.target.value })}
          placeholder="Describe your short-term objectives, what you want to achieve in the next 6-12 months..."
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
          htmlFor="longTermGoals"
          style={{
            ...applyStyle(styles.textSm),
            ...applyStyle(styles.fontMedium),
          }}
        >
          What are your long-term goals (3–5 years)?
        </label>
        <textarea
          id="longTermGoals"
          value={formData.longTermGoals}
          onChange={(e) => updateFormData({ longTermGoals: e.target.value })}
          placeholder="Share your vision for where you want your personal brand to be in 3-5 years..."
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
          htmlFor="audiencePerception"
          style={{
            ...applyStyle(styles.textSm),
            ...applyStyle(styles.fontMedium),
          }}
        >
          How would you like your audience to perceive your personal brand?
        </label>
        <textarea
          id="audiencePerception"
          value={formData.audiencePerception}
          onChange={(e) =>
            updateFormData({ audiencePerception: e.target.value })
          }
          placeholder="Describe the perception, emotions, and thoughts you want people to have when they think of your brand..."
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

      <div style={applyStyle(styles.spaceY4)}>
        <label
          style={{
            ...applyStyle(styles.textSm),
            ...applyStyle(styles.fontMedium),
          }}
        >
          Are you aiming for: (Select all that apply)
        </label>
        <div
          style={{
            ...applyStyle(styles.grid),
            ...applyStyle(styles.gridCols1),
            ...applyStyle(styles.gridCols2Md),
            ...applyStyle(styles.gap4),
          }}
        >
          {aimOptions.map((aim) => (
            <div
              key={aim}
              style={{
                ...applyStyle(styles.flex),
                ...applyStyle(styles.itemsCenter),
                ...applyStyle(styles.spaceX3),
              }}
            >
              <input
                type="checkbox"
                id={aim}
                checked={formData.aims?.includes(aim) || false}
                onChange={() => handleAimToggle(aim)}
                style={{
                  ...applyStyle(styles.transitionAll),
                  ...applyStyle(styles.duration200),
                }}
              />
              <label
                htmlFor={aim}
                style={{
                  ...applyStyle(styles.textSm),
                  ...applyStyle(styles.cursorPointer),
                }}
              >
                {aim}
              </label>
            </div>
          ))}
        </div>

        <div
          style={{ ...applyStyle(styles.spaceY2), ...applyStyle(styles.mt4) }}
        >
          <label
            htmlFor="otherAims"
            style={{
              ...applyStyle(styles.textSm),
              ...applyStyle(styles.fontMedium),
            }}
          >
            Other:
          </label>
          <input
            type="text"
            id="otherAims"
            value={formData.otherAims}
            onChange={(e) => updateFormData({ otherAims: e.target.value })}
            placeholder="Specify other aims or goals..."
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
    </div>
  );
};
