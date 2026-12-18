"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Header } from "@/components/Header";
import {
  experiences,
  projects,
  recommendations,
  skillGroups,
  socialLinks,
} from "@/data/portfolio";
import {
  AboutCopy,
  AboutGrid,
  AchievementList,
  ActionRow,
  CompanyInfo,
  ContactContent,
  ContactLink,
  ContactSection,
  Education,
  ExperienceItem,
  ExperienceList,
  Footer,
  FooterInner,
  FooterLinks,
  HeroCopy,
  HeroDescription,
  HeroName,
  HeroSection,
  HeroTitle,
  Location,
  Main,
  Period,
  Portrait,
  PrimaryLink,
  ProjectDescription,
  ProjectItem,
  ProjectLinks,
  ProjectList,
  ProjectMeta,
  RecommendationItem,
  RecommendationList,
  ResponsiveMain,
  RoleArticle,
  RoleHeader,
  Roles,
  SecondaryLink,
  Section,
  SectionHeader,
  SkillGroup,
  SkillGroups,
  TechList,
  TechTag,
} from "@/styles/HomeStyled";
import FlavioPortrait from "../../public/flavio.png";

const resumeFileName = "Flavio-Henrique-Resume.pdf";

export default function Home() {
  const mainRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!mainRef.current) return;

    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    const context = gsap.context(() => {
      media.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-hero-reveal]", {
          duration: 0.75,
          ease: "power3.out",
          opacity: 0,
          stagger: 0.1,
          y: 32,
        });

        gsap.utils
          .toArray<HTMLElement>("[data-scroll-section]")
          .forEach((section) => {
            const targets = section.querySelectorAll("[data-scroll-reveal]");
            if (!targets.length) return;

            gsap.from(targets, {
              duration: 0.65,
              ease: "power2.out",
              opacity: 0,
              scrollTrigger: {
                once: true,
                start: "top 78%",
                trigger: section,
              },
              stagger: 0.1,
              y: 28,
            });
          });
      });
    }, mainRef);

    return () => {
      media.revert();
      context.revert();
    };
  }, []);

  return (
    <ResponsiveMain>
      <Header />
      <Main ref={mainRef} id="main-content" tabIndex={-1}>
        <HeroSection id="home">
          <HeroCopy>
            <HeroName data-hero-reveal>
              Flávio Henrique Marques de Sousa
            </HeroName>
            <HeroTitle data-hero-reveal>
              I build web and mobile
              <span>products, end to end.</span>
            </HeroTitle>
            <HeroDescription data-hero-reveal>
              I turn complex business problems into reliable, scalable products
              with React, Next.js, React Native, Node.js, TypeScript, and AWS.
              I care about clean code, thoughtful architecture, and measurable
              results.
            </HeroDescription>
            <ActionRow data-hero-reveal>
              <PrimaryLink
                href="/Profile-4.pdf"
                download={resumeFileName}
              >
                Get a copy of my résumé
              </PrimaryLink>
              <SecondaryLink href="#projects">
                See selected projects
              </SecondaryLink>
            </ActionRow>
          </HeroCopy>
          <Portrait data-hero-reveal>
            <Image
              src={FlavioPortrait}
              alt="Flávio Henrique smiling"
              priority
            />
            <figcaption>Based in Paraíba, Brazil</figcaption>
          </Portrait>
        </HeroSection>

        <Section id="about" data-scroll-section>
          <SectionHeader data-scroll-reveal>
            <h2>About me</h2>
            <p>
              I enjoy owning the path from an initial idea to a stable product
              that people can use.
            </p>
          </SectionHeader>
          <AboutGrid data-scroll-reveal>
            <AboutCopy>
              <p>
                I am a full-stack developer focused on turning complex business
                problems into efficient, scalable technology. I work across web,
                mobile, backend, cloud, and databases, with a particular interest
                in serverless architectures on AWS.
              </p>
              <p>
                Clean code, agile collaboration, and continuous learning guide
                how I work. I enjoy contributing to teams that value quality,
                security, and practical engineering decisions.
              </p>
              <Education>
                <h3>Federal Institute of Paraíba</h3>
                <p>Technologist in Systems Analysis and Development</p>
                <p>Apr 2022 — Sep 2025</p>
              </Education>
            </AboutCopy>
            <SkillGroups>
              {skillGroups.map((group) => (
                <SkillGroup key={group.title}>
                  <h3>{group.title}</h3>
                  <ul>
                    {group.skills.map((skill) => (
                      <li key={skill}>{skill}</li>
                    ))}
                  </ul>
                </SkillGroup>
              ))}
            </SkillGroups>
          </AboutGrid>
        </Section>

        <Section id="experience" data-scroll-section>
          <SectionHeader data-scroll-reveal>
            <h2>Experience</h2>
            <p>
              Full-stack work across ecommerce, education, and digital products,
              from frontend architecture to cloud-backed APIs.
            </p>
          </SectionHeader>
          <ExperienceList data-scroll-reveal role="list">
            {experiences.map((experience) => (
              <ExperienceItem key={experience.company}>
                <CompanyInfo>
                  <h3>{experience.company}</h3>
                  <p>{experience.kind}</p>
                </CompanyInfo>
                <Roles>
                  {experience.roles.map((role) => (
                    <RoleArticle key={`${experience.company}-${role.title}`}>
                      <RoleHeader>
                        <h4>{role.title}</h4>
                        <Period>{role.period}</Period>
                      </RoleHeader>
                      {role.location && <Location>{role.location}</Location>}
                      <AchievementList>
                        {role.achievements.map((achievement) => (
                          <li key={achievement}>{achievement}</li>
                        ))}
                      </AchievementList>
                      <TechList
                        aria-label={`Technologies and practices used at ${experience.company}`}
                      >
                        {role.technologies.map((technology) => (
                          <TechTag key={technology}>{technology}</TechTag>
                        ))}
                      </TechList>
                    </RoleArticle>
                  ))}
                </Roles>
              </ExperienceItem>
            ))}
          </ExperienceList>
        </Section>

        <Section id="projects" data-scroll-section>
          <SectionHeader data-scroll-reveal>
            <h2>Selected projects</h2>
            <div>
              <p>
                Personal projects that demonstrate product thinking, full-stack
                implementation, API integration, and maintainable code.
              </p>
              <SecondaryLink
                href={socialLinks.github}
                target="_blank"
                rel="noreferrer"
              >
                View all on GitHub
              </SecondaryLink>
            </div>
          </SectionHeader>
          <ProjectList data-scroll-reveal role="list">
            {projects.map((project) => (
              <ProjectItem key={project.name}>
                <div>
                  <h3>{project.name}</h3>
                  <ProjectDescription>
                    {project.description}
                  </ProjectDescription>
                </div>
                <ProjectMeta>
                  <TechList aria-label={`Technologies used in ${project.name}`}>
                    {project.technologies.map((technology) => (
                      <TechTag key={technology}>{technology}</TechTag>
                    ))}
                  </TechList>
                  <ProjectLinks>
                    {project.repositories.map((repository) => (
                      <SecondaryLink
                        key={repository.url}
                        href={repository.url}
                        target="_blank"
                        rel="noreferrer"
                      >
                        {repository.label}
                      </SecondaryLink>
                    ))}
                    {project.liveSite && (
                      <SecondaryLink
                        href={project.liveSite}
                        target="_blank"
                        rel="noreferrer"
                      >
                        Live site
                      </SecondaryLink>
                    )}
                  </ProjectLinks>
                </ProjectMeta>
              </ProjectItem>
            ))}
          </ProjectList>
        </Section>

        {recommendations.length > 0 && (
          <Section id="recommendations" data-scroll-section>
            <SectionHeader data-scroll-reveal>
              <h2>Recommendations</h2>
              <p>What collaborators say about working with me.</p>
            </SectionHeader>
            <RecommendationList data-scroll-reveal>
              {recommendations.map((recommendation) => (
                <RecommendationItem
                  key={recommendation.author}
                  cite={recommendation.profileUrl}
                >
                  <p>“{recommendation.quote}”</p>
                  <footer>
                    <strong>
                      <a
                        href={recommendation.profileUrl}
                        target="_blank"
                        rel="noreferrer"
                      >
                        {recommendation.author}
                      </a>
                    </strong>
                    <br />
                    {recommendation.role}
                  </footer>
                </RecommendationItem>
              ))}
            </RecommendationList>
          </Section>
        )}

        <ContactSection id="contact" data-scroll-section>
          <ContactContent>
            <div data-scroll-reveal>
              <h2>Let’s build something useful.</h2>
              <p>
                If you are hiring or have a project that needs a full-stack
                developer, tell me what you are working on.
              </p>
            </div>
            <div data-scroll-reveal>
              <PrimaryLink href={`mailto:${socialLinks.email}`}>
                Send me an email
              </PrimaryLink>
              <br />
              <ContactLink
                href="/Profile-4.pdf"
                download={resumeFileName}
              >
                Get a copy of my résumé
              </ContactLink>
            </div>
          </ContactContent>
        </ContactSection>
      </Main>
      <Footer>
        <FooterInner>
          <p>Flávio Henrique</p>
          <FooterLinks>
            <a href={socialLinks.github} target="_blank" rel="noreferrer">
              GitHub
            </a>
            <a href={socialLinks.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
            <a href={`mailto:${socialLinks.email}`}>Email</a>
          </FooterLinks>
        </FooterInner>
      </Footer>
    </ResponsiveMain>
  );
}
