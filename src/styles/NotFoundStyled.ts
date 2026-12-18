import Link from "next/link";
import styled from "styled-components";
import theme from "./theme";

export const Container = styled.main`
  align-items: flex-start;
  background: ${theme.colors.background};
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  inset: 0;
  justify-content: center;
  padding: 2rem;
  position: fixed;

  h1 {
    color: ${theme.colors.primary};
    font-family: ${theme.fonts.jura};
    font-size: ${theme.fontSizes.section};
  }

  p {
    max-width: 45ch;
  }
`;

export const HomeLink = styled(Link)`
  color: ${theme.colors.text};
  font-weight: 700;
  text-decoration-color: ${theme.colors.primary};
  text-decoration-thickness: 2px;
  text-underline-offset: 5px;
`;
