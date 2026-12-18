import fonts from "./fonts";

const theme = {
  colors: {
    primary: "#2890DC",
    secondary: "#AA80EA",
    background: "#F8FCFE",
    surface: "#FFFFFF",
    text: "#12314F",
    muted: "#49657F",
    accent: "#FCEA2B",
    border: "#B9D8EC",
  },
  fonts: {
    ...fonts,
  },
  fontSizes: {
    small: "0.875rem",
    body: "1rem",
    lead: "clamp(1.05rem, 1.5vw, 1.2rem)",
    section: "clamp(2.5rem, 5vw, 4.5rem)",
    display: "clamp(3.25rem, 7vw, 6.6rem)",
  },
  spacing: {
    xs: "0.25rem",
    sm: "0.5rem",
    md: "1rem",
    lg: "1.5rem",
    xl: "2rem",
    xxl: "3rem",
    section: "clamp(4.5rem, 10vw, 8rem)",
  },
  layout: {
    content: "70rem",
    reading: "68ch",
  },
  radii: {
    small: "0.25rem",
    medium: "0.75rem",
  },
  breakpoints: {
    mobile: "36rem",
    tablet: "48rem",
  },
};

export default theme;
