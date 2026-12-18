import styled from "styled-components";

export const SkipLink = styled.a`
  background: ${({ theme }) => theme.colors.accent};
  color: ${({ theme }) => theme.colors.text};
  left: 1rem;
  padding: 0.75rem;
  position: fixed;
  top: -6rem;
  z-index: 200;

  &:focus {
    top: 0.5rem;
  }
`;

export const Container = styled.header`
  background: ${({ theme }) => theme.colors.background};
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
  left: 0;
  position: fixed;
  right: 0;
  top: 0;
  z-index: 100;
`;

export const Inner = styled.div`
  align-items: center;
  display: flex;
  gap: 2rem;
  justify-content: space-between;
  margin: 0 auto;
  min-height: 5rem;
  padding: 0.75rem 0;
  width: min(calc(100% - 3rem), ${({ theme }) => theme.layout.content});
`;

export const Brand = styled.a`
  flex-shrink: 0;
  font-family: ${({ theme }) => theme.fonts.jura};
  font-size: 1.25rem;
  font-weight: 700;
  text-decoration: none;
`;

export const Links = styled.nav`
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem 1.25rem;
  justify-content: flex-end;
`;

export const AnchorLink = styled.a`
  color: ${({ theme }) => theme.colors.muted};
  font-size: ${({ theme }) => theme.fontSizes.small};
  font-weight: 600;
  text-decoration: none;

  &:hover {
    color: ${({ theme }) => theme.colors.primary};
  }
`;

export const ResumeLink = styled.a`
  background: ${({ theme }) => theme.colors.accent};
  border: 1px solid ${({ theme }) => theme.colors.text};
  border-radius: ${({ theme }) => theme.radii.small};
  color: ${({ theme }) => theme.colors.text};
  font-size: ${({ theme }) => theme.fontSizes.small};
  font-weight: 700;
  padding: 0.4rem 0.65rem;
  text-decoration: none;
`;

export const ResponsiveHeader = styled.div`
  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    ${Inner} {
      align-items: flex-start;
      flex-direction: column;
      gap: 0.5rem;
    }

    ${Links} {
      justify-content: flex-start;
    }
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    ${Inner} {
      width: min(calc(100% - 2rem), ${({ theme }) => theme.layout.content});
    }

    ${Links} {
      gap: 0.5rem 0.9rem;
    }
  }
`;
