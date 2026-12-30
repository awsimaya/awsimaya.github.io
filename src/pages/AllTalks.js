import React from 'react';
import styled from 'styled-components';
import CompactList from '../components/CompactList';
import { Heading, Inner, Section, SubHeading } from '../components/ui';
import { articles, dotnetVideos, engagements, webinars } from '../data/talks';

const Block = styled.div`
  margin-top: 3rem;
`;

const lists = [
  { title: 'Conference talks', items: engagements },
  { title: 'Webinars and online events', items: webinars },
  { title: 'Articles and interviews', items: articles },
  { title: '.NET on AWS videos', items: dotnetVideos },
];

const AllTalks = () => (
  <Section>
    <Inner>
      <Heading as="h1">Talks, webinars and articles</Heading>
      {lists.map((list) => (
        <Block key={list.title}>
          <SubHeading as="h2">{list.title}</SubHeading>
          <CompactList items={list.items} />
        </Block>
      ))}
    </Inner>
  </Section>
);

export default AllTalks;
