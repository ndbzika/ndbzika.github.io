import styled from "styled-components";

export const Main = styled.main`
  overflow: hidden;
  width: 100%;
`;

export const HeroSection = styled.section`
  align-items: center;
  display: grid;
  gap: clamp(3rem, 7vw, 6rem);
  grid-template-columns: minmax(0, 1.25fr) minmax(17rem, 0.75fr);
  margin: 0 auto;
  min-height: 100svh;
  padding: 9rem 0 5rem;
  width: min(calc(100% - 3rem), ${({ theme }) => theme.layout.content});
`;

export const HeroCopy = styled.div`
  align-items: flex-start;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`;

export const HeroName = styled.p`
  font-size: ${({ theme }) => theme.fontSizes.lead};
  font-weight: 600;
`;

export const HeroTitle = styled.h1`
  color: ${({ theme }) => theme.colors.primary};
  font-size: ${({ theme }) => theme.fontSizes.display};
  font-weight: 700;
  letter-spacing: -0.055em;
  line-height: 0.94;
  max-width: 11ch;

  span {
    color: ${({ theme }) => theme.colors.text};
    display: block;
  }
`;

export const HeroDescription = styled.p`
  font-size: ${({ theme }) => theme.fontSizes.lead};
  line-height: 1.7;
  max-width: 56ch;
`;

export const ActionRow = styled.div`
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: 1.25rem;
  margin-top: 0.5rem;
`;

export const PrimaryLink = styled.a`
  background: ${({ theme }) => theme.colors.accent};
  border: 2px solid ${({ theme }) => theme.colors.text};
  border-radius: ${({ theme }) => theme.radii.small};
  box-shadow: 5px 5px 0 ${({ theme }) => theme.colors.text};
  color: ${({ theme }) => theme.colors.text};
  display: inline-block;
  font-weight: 700;
  padding: 0.85rem 1.1rem;
  text-decoration: none;

  &:hover {
    transform: translate(2px, 2px);
    box-shadow: 3px 3px 0 ${({ theme }) => theme.colors.text};
  }

  @media (prefers-reduced-motion: no-preference) {
    transition: box-shadow 160ms ease, transform 160ms ease;
  }
`;

export const SecondaryLink = styled.a`
  color: ${({ theme }) => theme.colors.text};
  font-weight: 700;
  text-decoration-color: ${({ theme }) => theme.colors.primary};
  text-decoration-line: underline;
  text-decoration-thickness: 2px;
  text-underline-offset: 5px;

  &:hover {
    color: ${({ theme }) => theme.colors.primary};
  }
`;

export const Portrait = styled.figure`
  background: ${({ theme }) => theme.colors.primary};
  border: 2px solid ${({ theme }) => theme.colors.text};
  box-shadow: 14px 14px 0 ${({ theme }) => theme.colors.secondary};
  justify-self: end;
  max-width: 22rem;
  padding: 1.25rem;
  width: 100%;

  img {
    border: 2px solid ${({ theme }) => theme.colors.text};
    height: auto;
    width: 100%;
  }

  figcaption {
    background: ${({ theme }) => theme.colors.accent};
    color: ${({ theme }) => theme.colors.text};
    font-size: ${({ theme }) => theme.fontSizes.small};
    font-weight: 700;
    margin-top: 1rem;
    padding: 0.7rem;
    text-align: center;
  }
`;

export const Section = styled.section`
  border-top: 1px solid ${({ theme }) => theme.colors.border};
  margin: 0 auto;
  padding: ${({ theme }) => theme.spacing.section} 0;
  scroll-margin-top: 5rem;
  width: min(calc(100% - 3rem), ${({ theme }) => theme.layout.content});
`;

export const SectionHeader = styled.div`
  align-items: end;
  display: grid;
  gap: 2rem;
  grid-template-columns: minmax(0, 1.2fr) minmax(0, 0.8fr);
  margin-bottom: 3rem;

  h2 {
    font-size: ${({ theme }) => theme.fontSizes.section};
    letter-spacing: -0.04em;
  }

  p {
    color: ${({ theme }) => theme.colors.muted};
    font-size: ${({ theme }) => theme.fontSizes.lead};
    max-width: 52ch;
  }
`;

export const ExperienceList = styled.ol`
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
  list-style: none;
`;

export const ExperienceItem = styled.li`
  border-top: 1px solid ${({ theme }) => theme.colors.border};
  display: grid;
  gap: 3rem;
  grid-template-columns: minmax(10rem, 0.65fr) minmax(0, 1.75fr);
  padding: 2.5rem 0;
`;

export const CompanyInfo = styled.div`
  h3 {
    font-size: 1.5rem;
  }

  p {
    color: ${({ theme }) => theme.colors.muted};
    font-size: ${({ theme }) => theme.fontSizes.small};
    margin-top: 0.5rem;
  }
`;

export const Roles = styled.div`
  display: grid;
  gap: 2.75rem;
`;

export const RoleArticle = styled.article``;

export const RoleHeader = styled.div`
  align-items: baseline;
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem 1.5rem;
  justify-content: space-between;

  h4 {
    color: ${({ theme }) => theme.colors.primary};
    font-size: 1.4rem;
  }
`;

export const Period = styled.p`
  color: ${({ theme }) => theme.colors.muted};
  font-size: ${({ theme }) => theme.fontSizes.small};
  font-weight: 600;
`;

export const Location = styled.p`
  color: ${({ theme }) => theme.colors.muted};
  font-size: ${({ theme }) => theme.fontSizes.small};
  margin-top: 0.35rem;
`;

export const AchievementList = styled.ul`
  display: grid;
  gap: 0.75rem;
  list-style: none;
  margin-top: 1.25rem;
  max-width: 72ch;

  li {
    padding-left: 1.25rem;
    position: relative;
  }

  li::before {
    background: ${({ theme }) => theme.colors.accent};
    border: 1px solid ${({ theme }) => theme.colors.text};
    content: "";
    height: 0.55rem;
    left: 0;
    position: absolute;
    top: 0.55rem;
    width: 0.55rem;
  }
`;

export const TechList = styled.ul`
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  list-style: none;
  margin-top: 1.25rem;
`;

export const TechTag = styled.li`
  background: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radii.small};
  color: ${({ theme }) => theme.colors.text};
  font-size: ${({ theme }) => theme.fontSizes.small};
  padding: 0.25rem 0.55rem;
`;

export const ProjectList = styled.ul`
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
  list-style: none;
`;

export const ProjectItem = styled.li`
  border-top: 1px solid ${({ theme }) => theme.colors.border};
  display: grid;
  gap: 4rem;
  grid-template-columns: minmax(0, 1.15fr) minmax(0, 0.85fr);
  padding: 2.75rem 0;

  h3 {
    font-size: clamp(1.8rem, 3vw, 2.5rem);
  }
`;

export const ProjectDescription = styled.p`
  margin-top: 1rem;
  max-width: 58ch;
`;

export const ProjectMeta = styled.div`
  border-left: 2px solid ${({ theme }) => theme.colors.primary};
  padding-left: 1.5rem;
`;

export const ProjectLinks = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem 1.25rem;
  margin-top: 1.5rem;
`;

export const AboutGrid = styled.div`
  display: grid;
  gap: 4rem;
  grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr);
`;

export const AboutCopy = styled.div`
  p + p {
    margin-top: 1rem;
  }
`;

export const Education = styled.div`
  border-left: 4px solid ${({ theme }) => theme.colors.primary};
  margin-top: 2rem;
  padding-left: 1rem;

  h3 {
    font-size: 1.25rem;
  }

  p {
    color: ${({ theme }) => theme.colors.muted};
    margin-top: 0.5rem;
  }
`;

export const SkillGroups = styled.div`
  display: grid;
  gap: 2rem;
  grid-template-columns: repeat(2, minmax(0, 1fr));
`;

export const SkillGroup = styled.div`
  border-top: 3px solid ${({ theme }) => theme.colors.primary};
  padding-top: 1rem;

  h3 {
    font-size: 1.25rem;
  }

  ul {
    color: ${({ theme }) => theme.colors.muted};
    list-style: none;
    margin-top: 0.75rem;
  }

  li + li {
    margin-top: 0.35rem;
  }
`;

export const RecommendationList = styled.div`
  display: flex;
  gap: 2rem;
  overflow-x: auto;
  overscroll-behavior-x: contain;
  padding-bottom: 1rem;
  scroll-snap-type: x mandatory;
  touch-action: manipulation;
`;

export const RecommendationItem = styled.blockquote`
  border-left: 4px solid ${({ theme }) => theme.colors.accent};
  display: flex;
  flex: 0 0 calc((100% - 4rem) / 3);
  flex-direction: column;
  padding-left: 1.5rem;
  scroll-snap-align: start;

  p {
    font-size: ${({ theme }) => theme.fontSizes.lead};
  }

  footer {
    color: ${({ theme }) => theme.colors.muted};
    margin-top: auto;
    padding-top: 1rem;
  }

  strong {
    color: ${({ theme }) => theme.colors.text};
    font-style: normal;
    font-weight: 700;
  }

  strong a {
    text-decoration-color: ${({ theme }) => theme.colors.primary};
    text-underline-offset: 4px;
  }
`;

export const ContactSection = styled.section`
  background: ${({ theme }) => theme.colors.text};
  color: ${({ theme }) => theme.colors.surface};
  padding: ${({ theme }) => theme.spacing.section} 0;
  scroll-margin-top: 5rem;
`;

export const ContactContent = styled.div`
  align-items: end;
  display: grid;
  gap: 3rem;
  grid-template-columns: minmax(0, 1fr) auto;
  margin: 0 auto;
  width: min(calc(100% - 3rem), ${({ theme }) => theme.layout.content});

  h2 {
    font-size: ${({ theme }) => theme.fontSizes.section};
    letter-spacing: -0.04em;
    max-width: 13ch;
  }

  p {
    margin-top: 1.25rem;
    max-width: 52ch;
  }
`;

export const ContactLink = styled.a`
  color: ${({ theme }) => theme.colors.surface};
  display: inline-block;
  font-weight: 700;
  margin-top: 1.5rem;
  text-decoration-color: ${({ theme }) => theme.colors.accent};
  text-decoration-thickness: 2px;
  text-underline-offset: 5px;
`;

export const Footer = styled.footer`
  background: ${({ theme }) => theme.colors.text};
  color: ${({ theme }) => theme.colors.surface};
`;

export const FooterInner = styled.div`
  align-items: center;
  border-top: 1px solid ${({ theme }) => theme.colors.primary};
  display: flex;
  gap: 1.5rem;
  justify-content: space-between;
  margin: 0 auto;
  padding: 2rem 0;
  width: min(calc(100% - 3rem), ${({ theme }) => theme.layout.content});
`;

export const FooterLinks = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 1.25rem;

  a {
    text-decoration-color: ${({ theme }) => theme.colors.accent};
    text-underline-offset: 4px;
  }
`;

export const ResponsiveMain = styled.div`
  @media (max-width: ${({ theme }) => theme.breakpoints.tablet}) {
    ${HeroSection} {
      grid-template-columns: 1fr;
      min-height: auto;
    }

    ${Portrait} {
      justify-self: start;
      max-width: 20rem;
    }

    ${SectionHeader},
    ${ExperienceItem},
    ${ProjectItem},
    ${AboutGrid},
    ${ContactContent} {
      grid-template-columns: 1fr;
    }

    ${ProjectMeta} {
      border-left: 0;
      border-top: 2px solid ${({ theme }) => theme.colors.primary};
      padding-left: 0;
      padding-top: 1.25rem;
    }

    ${RecommendationItem} {
      flex-basis: 75%;
    }
  }

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    ${HeroSection},
    ${Section},
    ${ContactContent},
    ${FooterInner} {
      width: min(calc(100% - 2rem), ${({ theme }) => theme.layout.content});
    }

    ${HeroSection} {
      padding-top: 10rem;
    }

    ${ActionRow} {
      align-items: stretch;
      flex-direction: column;
      text-align: center;
    }

    ${RoleHeader} {
      align-items: flex-start;
      flex-direction: column;
    }

    ${RecommendationItem} {
      flex-basis: 85%;
    }

    ${SkillGroups} {
      grid-template-columns: 1fr;
    }

    ${FooterInner} {
      align-items: flex-start;
      flex-direction: column;
    }
  }
`;
