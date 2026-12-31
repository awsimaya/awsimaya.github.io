import React from 'react';
import { Link } from 'react-router-dom';
import styled from 'styled-components';
import { Heading, Inner, LinkRow, Section, SubHeading, Text, TextLink } from '../components/ui';

// Career drawn as a trace waterfall, the chart used to read distributed traces.
const START = 2002;
const NOW = new Date().getFullYear() + 1;
const at = (year) => `${((year - START) / (NOW - START)) * 100}%`;

const Row = styled.div`
  display: grid;
  grid-template-columns: 1fr 1.35fr;
  gap: 0.75rem 3rem;
  padding: 1.35rem 0;
  border-top: 1px solid ${({ theme }) => theme.colors.line};

  @media (max-width: 760px) {
    grid-template-columns: 1fr;
  }
`;

const Role = styled.p`
  margin: 0;
  line-height: 1.5;
  color: ${({ theme }) => theme.colors.muted};
`;

const Track = styled.div`
  position: relative;
  height: 12px;
  margin: 0.4rem 0 0.8rem;
  background: ${({ theme }) => theme.colors.background};
`;

const Span = styled.span`
  position: absolute;
  top: 0;
  bottom: 0;
  border-radius: 2px;
  background: ${({ $current, theme }) => ($current ? theme.colors.signal : theme.colors.accent)};
`;

const Awards = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 2rem;
  margin-top: 3rem;

  @media (max-width: 1000px) {
    grid-template-columns: 1fr 1fr;
  }

  @media (max-width: 760px) {
    grid-template-columns: 1fr;
    gap: 1.25rem;
  }
`;

const jobs = [
  { company: 'Amazon Web Services', role: 'Principal Observability Customer Success Specialist', dates: 'April 2026 to present', from: 2026.25, to: NOW, summary: 'Lead agentic AI observability projects for large enterprises across industries. Grew the team’s customer engagements by 400%.' },
  { company: 'Amazon Web Services', role: 'Senior Manager, Worldwide Specialist Solutions Architecture', dates: '2023 to April 2026', from: 2023, to: 2026.25, summary: 'Managed a specialist team of 8 for a $4.2B Cloud Operations business.' },
  { company: 'Amazon Web Services', role: 'Senior Solutions Architect, promoted to Principal Specialist Solutions Architect in 2021', dates: '2018 to 2023', from: 2018, to: 2023, summary: 'Core team member on major observability launches, including Amazon’s managed Prometheus and Grafana services. Created the AWS Observability Workshop.' },
  { company: 'Bisk Education', role: 'Director of Software Engineering', dates: '2015 to 2018', from: 2015, to: 2018, summary: 'Ran software engineering and enterprise architecture. Modernized development practices, messaging, telephony and marketing systems, and led the company-wide Salesforce migration.' },
  { company: 'Convene Technologies', role: 'Senior Solutions Architect', dates: '2014 to 2015', from: 2014, to: 2015, summary: 'Built a healthcare product on Azure, and designed cloud provisioning features that ServiceNow adopted into its platform.' },
  { company: 'Microsoft', role: 'Associate Consultant, then Program Manager', dates: '2006 to 2014', from: 2006, to: 2014, summary: 'Led Windows 7 modernization of 50,000+ devices and 5,000+ applications for large retail, telecom and technology companies, and Mediaroom television deployments in 15+ US and Mexican cities. Ran 3 global early-adopter programs across 15 countries. Lead developer on a 650,000-mailbox Exchange migration, the largest in Microsoft history.' },
  { company: 'Hewlett Packard and Virtusa', role: 'Software Engineer', dates: '2002 to 2006', from: 2002, to: 2006, summary: 'Lead developer on several projects, building enterprise applications and systems integrations.' },
];

const awards = [
  { title: 'AWS Certified AI Practitioner', detail: 'Current certification' },
  { title: 'AWS Inspiration Award', detail: 'For mentoring technical architects worldwide, 2023' },
  { title: '“Big Team” Global Award', detail: 'From Steve Ballmer, for Exchange migration tooling at Microsoft' },
  { title: 'Bill Gates “Think Week”', detail: 'Innovation paper selected and recognized by Bill Gates' },
];

const Experience = () => (
  <Section id="experience" $band>
    <Inner>
      <Heading>A career across Microsoft, Bisk Education and AWS</Heading>
      {jobs.map((job) => (
        <Row key={job.role}>
          <div>
            <SubHeading>{job.company}</SubHeading>
            <Role>{job.role}</Role>
            <Role>{job.dates}</Role>
          </div>
          <div>
            <Track aria-hidden="true">
              <Span $current={job.to === NOW} style={{ left: at(job.from), width: `calc(${at(job.to)} - ${at(job.from)})` }} />
            </Track>
            <Text>{job.summary}</Text>
          </div>
        </Row>
      ))}
      <LinkRow>
        <TextLink as={Link} to="/resume">Read the full résumé</TextLink>
      </LinkRow>

      {/* id keeps old #recognition links working */}
      <Awards id="recognition">
        {awards.map((a) => (
          <div key={a.title}>
            <SubHeading>{a.title}</SubHeading>
            <Text>{a.detail}</Text>
          </div>
        ))}
      </Awards>
    </Inner>
  </Section>
);

export default Experience;
