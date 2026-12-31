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
          </Text>
          <Text>
            The architects were responsible for enterprise architecture design. I led that team and set up the
            Architecture Review Board process.
          </Text>
          <Text>
            I reorganized five technology teams, moved them to Agile and DevOps, and led the switch from a
            self-managed CRM to Salesforce, reporting progress up to the CEO. I also rolled out a cloud-based
            messaging system that simplified integrations with university systems.
          </Text>
        </div>
      </Columns>
    </Inner>
  </Section>
);

export default Leadership;
