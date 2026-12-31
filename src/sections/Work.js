import React from 'react';
import styled from 'styled-components';
import { Heading, Inner, LinkRow, Section, SubHeading, Text, TextLink, external } from '../components/ui';

const Study = styled.article`
  display: grid;
  grid-template-columns: 1fr 2fr;
  gap: 1rem 4rem;
  padding: 2.25rem 0;
  border-top: 1px solid ${({ theme }) => theme.colors.line};

  @media (max-width: 760px) {
    grid-template-columns: 1fr;
    padding: 1.75rem 0;
  }
`;

const Parts = styled.dl`
  margin: 0;
  display: grid;
  grid-template-columns: 6rem 1fr;
  gap: 0.75rem 1rem;
  line-height: 1.65;

  @media (max-width: 480px) {
    grid-template-columns: 1fr;
    gap: 0.15rem;

    dd {
      margin-bottom: 0.75rem !important;
    }
  }

  dt {
    font-weight: 600;
    color: ${({ theme }) => theme.colors.ink};
  }

  dd {
    margin: 0;
    max-width: 58ch;
    color: ${({ theme }) => theme.colors.inkSoft};
  }
`;

// Problems for the public projects come from their documentation.
const studies = [
  {
    title: 'Scaling customer success with AI and partners',
    problem: 'Demand for hands-on observability projects needs to scale beyond what specialists can deliver themselves.',
    role: 'Developed the customer pipeline, wrote playbooks for our team and for AWS partners, and created an AI agent that helps deliver projects.',
    customers: 'Lead projects for large enterprises across industries: monitoring AI agents, and using AI for early detection, alerting and root cause analysis.',
    result: '400% increase in customer engagements for the team.',
    links: [],
  },
  {
    title: 'AWS Observability Maturity Model',
    problem: 'Teams monitor in silos with different tools, and most enterprises stall without knowing what to do next.',
    role: 'Led the design of a four-stage framework, from basic monitoring to AI-driven observability, that shows where a company stands and what to fix first.',
    result: 'The basis for 4 AWS go-to-market programs and all Observability Customer Success projects.',
    links: [
      { href: 'https://aws-observability.github.io/observability-best-practices/solutions/observability-maturity-model/', label: 'Read the model' },
    ],
  },
  {
    title: 'AWS Observability Workshop',
    role: 'Created a hands-on workshop by myself, then grew it to 120+ contributors. Available in English, Japanese and Korean.',
    result: 'Influences $470M in revenue each year. 60,000+ users and 5M+ page views, among the five most-used AWS workshops.',
    links: [{ href: 'https://observability.workshop.aws/', label: 'Open the workshop' }],
  },
];

const accelerators = {
  title: 'AWS Observability Accelerators',
  problem: 'Customers asked for an easier way to collect metrics, logs and traces from their container workloads.',
  role: 'Architected and delivered ready-made Terraform and CDK modules, with dashboards and alerts included.',
  result: '30,000+ customer deployments across 100+ organizations.',
  links: [
    { href: 'https://aws-observability.github.io/terraform-aws-observability-accelerator/', label: 'Terraform version' },
    { href: 'https://aws-observability.github.io/cdk-aws-observability-accelerator/', label: 'CDK version' },
  ],
};

const CaseStudy = ({ study }) => (
  <Study>
    <SubHeading>{study.title}</SubHeading>
    <div>
      <Parts>
        {study.problem && <><dt>Problem</dt><dd>{study.problem}</dd></>}
        <dt>My role</dt>
        <dd>{study.role}</dd>
        {study.customers && <><dt>Customers</dt><dd>{study.customers}</dd></>}
        {study.result && <><dt>Result</dt><dd><strong>{study.result}</strong></dd></>}
      </Parts>
      {study.links.length > 0 && (
        <LinkRow>
          {study.links.map((l) => <TextLink key={l.href} href={l.href} {...external}>{l.label}</TextLink>)}
        </LinkRow>
      )}
    </div>
  </Study>
);

const Work = () => (
  <Section id="work">
    <Inner>
      <Heading>Work that scaled beyond my team</Heading>
      {studies.map((study) => <CaseStudy key={study.title} study={study} />)}
      <Study>
        <SubHeading>Launches and guides</SubHeading>
        <div>
          <Text>
            I was on the core team for 12 AWS service launches, including Amazon Managed Service for Prometheus,
            Amazon Managed Grafana and AWS Distro for OpenTelemetry. I also led the creation of two public best
            practices guides, which together get 250,000+ views a year.
          </Text>
          <LinkRow>
            <TextLink href="https://aws-observability.github.io/observability-best-practices/" {...external}>Observability guide</TextLink>
            <TextLink href="https://aws-samples.github.io/cloud-operations-best-practices/" {...external}>Cloud Operations guide</TextLink>
          </LinkRow>
        </div>
      </Study>
      <CaseStudy study={accelerators} />
    </Inner>
  </Section>
);

export default Work;
