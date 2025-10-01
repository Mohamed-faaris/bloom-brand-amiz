export const styles = {
  fadeIn: {
    animation: "fadeIn 0.5s ease-in-out",
  },
  spaceY8: {
    "> * + *": {
      marginTop: "2rem",
    },
  },
  spaceY2: {
    "> * + *": {
      marginTop: "0.5rem",
    },
  },
  textSm: {
    fontSize: "0.875rem",
  },
  fontMedium: {
    fontWeight: 500,
  },
  textGray600: {
    color: "#4b5563",
  },
  mb3: {
    marginBottom: "0.75rem",
  },
  transitionAll: {
    transition: "all 0.3s ease-in-out",
  },
  duration300: {
    transitionDuration: "300ms",
  },
  focusRing2: {
    ":focus": {
      boxShadow: "0 0 0 2px rgba(59, 130, 246, 0.5)",
    },
  },
  focusRingPrimary20: {
    ":focus": {
      boxShadow: "0 0 0 2px rgba(59, 130, 246, 0.2)",
    },
  },
  wFull: {
    width: "100%",
  },
  px3: {
    paddingLeft: "0.75rem",
    paddingRight: "0.75rem",
  },
  py2: {
    paddingTop: "0.5rem",
    paddingBottom: "0.5rem",
  },
  border: {
    borderWidth: "1px",
    borderStyle: "solid",
  },
  borderGray300: {
    borderColor: "#d1d5db",
  },
  roundedMd: {
    borderRadius: "0.375rem",
  },
  minH140px: {
    minHeight: "140px",
  },
  minH120px: {
    minHeight: "120px",
  },
  "@keyframes fadeIn": {
    from: { opacity: 0 },
    to: { opacity: 1 },
  },
};
