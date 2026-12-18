"use client";

import { recommendations } from "@/data/portfolio";
import {
  AnchorLink,
  Brand,
  Container,
  Inner,
  Links,
  ResumeLink,
  ResponsiveHeader,
  SkipLink,
} from "./styled";

export const Header = () => {
  return (
    <ResponsiveHeader>
      <SkipLink href="#main-content">Skip to content</SkipLink>
      <Container>
        <Inner>
          <Brand href="#home" aria-label="Flávio Henrique, back to the top">
            Flávio Henrique
          </Brand>
          <Links aria-label="Main navigation">
            <AnchorLink href="#about">About</AnchorLink>
            <AnchorLink href="#experience">Experience</AnchorLink>
            <AnchorLink href="#projects">Projects</AnchorLink>
            {recommendations.length > 0 && (
              <AnchorLink href="#recommendations">Recommendations</AnchorLink>
            )}
            <AnchorLink href="#contact">Contact</AnchorLink>
            <ResumeLink
              href="/Profile-4.pdf"
              download="Flavio-Henrique-Resume.pdf"
            >
              Résumé
            </ResumeLink>
          </Links>
        </Inner>
      </Container>
    </ResponsiveHeader>
  );
};
