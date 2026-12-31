import React from 'react';
import styled from 'styled-components';
import { Heading, Inner, Section, SubHeading, Text } from '../components/ui';

const Columns = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 3rem 4rem;

  @media (max-width: 760px) {
    grid-template-columns: 1fr;
  }
`;

const Changes = styled.ul`
  margin: 0;
  padding-left: 1.2rem;
  max-width: 60ch;
  line-height: 1.55;
  color: ${({ theme }) => theme.colors.inkSoft};

  li {
    margin-bottom: 0.5rem;
  }
`;

const Leadership = () => (
  <Section id="leadership" $band>
    <Inner>
      <Heading>Building teams, and the way they work</Heading>
      <Columns>
        <div>
          <SubHeading>AWS: a small team with worldwide reach</SubHeading>
          <Text>
            From 2023 to 2026, I managed a team of 8 supporting a $4.2B Cloud Operations business. I set up how it
            ran: goals, project priorities, hiring, performance and career development. I have conducted 100+
            interviews and directly hired 6 people.
          </Text>
          <Text>
            I was also a founding member of a technical community that now has 1,500+ people across AWS. Through
            it I mentored 75+ people and helped open up opportunities that led to promotions for 25+ of them.
          </Text>
          <Text>
            In my current role, I wrote the playbook for how our team works, and another that lets AWS partners
            deliver the same projects.
          </Text>
          <Text>
            With customers, I have been the senior technical contact for 35+ enterprise accounts, working with their
            CTOs, CIOs and VPs of Engineering.
          </Text>
        </div>
        <div>
          <SubHeading>Bisk Education: rebuilding an engineering organization</SubHeading>
          <Text>
            As Director of Software Engineering, I managed 5 senior architects and a development manager with 20
            developers. QA, marketing technology and infrastructure, another 33 people, had a dotted line to me.
            I hired 10+ people and promoted 7.
          </Text>
          <Text>What changed while I was there:</Text>
          <Changes>
            <li>Set up the Architecture Review Board, and led the architects responsible for enterprise architecture</li>
            <li>Reorganized five technology teams and moved them to Agile and DevOps, which raised throughput by 20% and allowed Learning Management System releases with zero downtime</li>
            <li>Rolled out cloud-based messaging systems that quickly connected 12+ university systems</li>
            <li>Helped move on-premises telephony to a cloud-based system, raising uptime from 95% to 99.9%</li>
            <li>Led the evaluation and deployment of call analytics to improve customer service quality and performance</li>
            <li>Modernized marketing technology and lead generation systems, cutting lead qualification time by 25%</li>
            <li>Led the switch from a self-managed CRM to Salesforce, reporting progress up to the CEO</li>
          </Changes>
        </div>
      </Columns>
    </Inner>
  </Section>
);

export default Leadership;
