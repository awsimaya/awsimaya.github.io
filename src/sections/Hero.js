import React from 'react';
import { Link } from 'react-router-dom';
import styled from 'styled-components';
import { Button, Inner, Section } from '../components/ui';
import { email } from '../data/profile';

const Top = styled.div`
  display: grid;
  grid-template-columns: 1fr 300px;
  gap: 4rem;
  align-items: center;

  @media (max-width: 760px) {
    grid-template-columns: 1fr;
    gap: 1.75rem;
  }
`;

const Name = styled.h1`
  font-size: clamp(2.5rem, 5.6vw, 4.1rem);
  font-weight: 600;
  line-height: 1.02;
  letter-spacing: -0.025em;
  color: ${({ theme }) => theme.colors.ink};
  margin: 0 0 1.1rem 0;
`;

const Positioning = styled.p`
  font-size: clamp(1.2rem, 2.2vw, 1.5rem);
  font-weight: 500;
  line-height: 1.35;
  letter-spacing: -0.015em;
  color: ${({ theme }) => theme.colors.accent};
  margin: 0 0 1.1rem 0;
  text-wrap: balance;
`;

const Intro = styled.p`
  font-size: 1.08rem;
  line-height: 1.65;
  color: ${({ theme }) => theme.colors.inkSoft};
  max-width: 56ch;
  margin: 0 0 1.75rem 0;
`;

const Actions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
`;

const Photo = styled.img`
  display: block;
  width: 100%;
  aspect-ratio: 1;
  object-fit: cover;
  border-radius: ${({ theme }) => theme.radius};

  @media (max-width: 760px) {
    order: -1;
    width: 120px;
  }
`;

const Glance = styled.dl`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1.5rem 2rem;
  margin: 4rem 0 0 0;
  padding-top: 1.5rem;
  border-top: 2px solid ${({ theme }) => theme.colors.ink};

  @media (max-width: 900px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: 480px) {
    grid-template-columns: 1fr;
    margin-top: 2.5rem;
  }

  dt {
    font-size: 0.9rem;
    color: ${({ theme }) => theme.colors.muted};
    margin-bottom: 0.3rem;
  }

  dd {
    font-weight: 600;
    line-height: 1.45;
    color: ${({ theme }) => theme.colors.ink};
    margin: 0;
  }
`;

const glance = [
  { term: 'Current role', detail: 'Principal Observability Customer Success Specialist, AWS' },
  { term: 'Most recent team', detail: '8 people supporting a $4.2B business, at AWS until April 2026' },
  { term: 'Largest organization', detail: '26 reports and 33 dotted-line, at Bisk Education' },
  { term: 'Budgets owned', detail: '$10M team and $20M software licensing, at Bisk Education' },
];

const Hero = () => (
  <Section id="top">
    <Inner>
      <Top>
        <div>
          <Name>Imaya Kumar Jagannathan</Name>
          <Positioning>Solutions architecture leader for cloud and AI observability</Positioning>
          <Intro>
            At AWS, I help large enterprises monitor their AI agents, and use AI to find and fix problems sooner.
            I led a worldwide specialist team there until April 2026. Before AWS, I ran software engineering at
            Bisk Education.
          </Intro>
          <Actions>
            <Button href={`mailto:${email}`}>Email me</Button>
            <Button as={Link} to="/resume" $quiet>View résumé</Button>
          </Actions>
        </div>
        <Photo src="/images/profile_imaya.jpg" alt="Imaya Kumar Jagannathan" />
      </Top>
      {/* id keeps old #about links working */}
      <Glance id="about">
        {glance.map((g) => (
          <div key={g.term}>
            <dt>{g.term}</dt>
            <dd>{g.detail}</dd>
          </div>
        ))}
      </Glance>
    </Inner>
  </Section>
);

export default Hero;
