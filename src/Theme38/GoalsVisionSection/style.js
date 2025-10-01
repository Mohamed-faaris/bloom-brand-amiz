export const styles = {
  fadeIn: {
    animation: "fadeIn 0.5s ease-in-out",
  },
  spaceY8: {
    "> * + *": {
      marginTop: "2rem",
    },
  },
  spaceY4: {
    "> * + *": {
      marginTop: "1rem",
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
  transitionAll: {
    transition: "all 0.3s ease-in-out",
  },
  duration200: {
    transitionDuration: "200ms",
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
  minH120px: {
    minHeight: "120px",
  },
  grid: {
    display: "grid",
  },
  gridCols1: {
    gridTemplateColumns: "repeat(1, minmax(0, 1fr))",
  },
  gridCols2Md: {
    "@media (min-width: 768px)": {
      gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
    },
  },
  gap4: {
    gap: "1rem",
  },
  flex: {
    display: "flex",
  },
  itemsCenter: {
    alignItems: "center",
  },
  spaceX3: {
    "> * + *": {
      marginLeft: "0.75rem",
    },
  },
  cursorPointer: {
    cursor: "pointer",
  },
  mt4: {
    marginTop: "1rem",
  },
  "@keyframes fadeIn": {
    from: { opacity: 0 },
    to: { opacity: 1 },
  },
};
