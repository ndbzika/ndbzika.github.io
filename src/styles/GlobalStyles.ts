import { createGlobalStyle } from "styled-components";
import theme from "./theme";

const GlobalStyles = createGlobalStyle`
  * {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }

  html {
    background: ${theme.colors.background};
    scroll-padding-top: 3rem;
  }

  @media (prefers-reduced-motion: no-preference) {
    html {
      scroll-behavior: smooth;
    }
  }

  body {
    background: ${theme.colors.background};
    color: ${theme.colors.text};
    font-family: ${theme.fonts.rubik};
    font-size: ${theme.fontSizes.body};
    line-height: 1.6;
    min-width: 20rem;
  }

  h1,
  h2,
  h3,
  h4 {
    font-family: ${theme.fonts.jura};
    line-height: 1.08;
  }

  a,
  button {
    cursor: pointer;
  }

  a {
    color: inherit;
  }

  button,
  input,
  textarea,
  select {
    font: inherit;
  }

  img,
  svg {
    display: block;
    max-width: 100%;
  }

  ::selection {
    background: ${theme.colors.accent};
    color: ${theme.colors.text};
  }

  :focus-visible {
    outline: 3px solid ${theme.colors.secondary};
    outline-offset: 4px;
  }
`;

export default GlobalStyles;
