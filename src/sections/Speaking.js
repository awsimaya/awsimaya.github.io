import React from 'react';
import { Link } from 'react-router-dom';
import styled from 'styled-components';
import CompactList from '../components/CompactList';
import { Heading, Inner, LinkRow, Section, SubHeading, Text, TextLink, external } from '../components/ui';
import { engagements, showUrl } from '../data/talks';

const Featured = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 2rem;
  margin-bottom: 2.5rem;

  @media (max-width: 760px) {
    grid-template-columns: 1fr;
    gap: 1.25rem;
  }
`;

const Card = styled.a`
  display: block;

  @media (max-width: 760px) {
    display: grid;
    grid-template-columns: 120px 1fr;
    gap: 1rem;
  }

  img {
    display: block;
    width: 100%;
    aspect-ratio: 16 / 9;
    object-fit: cover;
    border-radius: ${({ theme }) => theme.radius};
  }

  h3 {
    font-size: 1.08rem;
    font-weight: 600;
    line-height: 1.35;
    letter-spacing: -0.01em;
    color: ${({ theme }) => theme.colors.ink};
    margin: 0.9rem 0 0.3rem;

    @media (max-width: 760px) {
      font-size: 1rem;
      margin-top: 0;
    }
  }

  p {
    margin: 0;
    font-size: 0.92rem;
    color: ${({ theme }) => theme.colors.muted};
  }

  &:hover h3 {
    color: ${({ theme }) => theme.colors.accent};
  }
`;

const Show = styled.div`
  margin-top: 3.5rem;
`;

// Picked by a piece of each talk's link. Featured talks also need a thumbnail
// in public/images/talks/, named by YouTube video id.
const find = (id) => engagements.find((talk) => talk.href.includes(id));
const featured = ['2qVgg-1VBAg', 'Z-eo1FMhksg', '2h1oaiyQ-oU'].map((id) => ({ ...find(id), id }));
const selected = ['renderatl', 'imaya_fidelity', 'LGD52z0LxAA'].map(find);

const Speaking = () => (
  <Section id="speaking">
    <Inner>
      <Heading>On stage at re:Invent every year since 2018</Heading>
      <Featured>
        {featured.map((talk) => (
          <Card key={talk.id} href={talk.href} {...external}>
            <img src={`/images/talks/${talk.id}.jpg`} alt="" />
            <div>
              <h3>{talk.title}</h3>
              <p>{talk.meta} {talk.year}</p>
            </div>
          </Card>
        ))}
      </Featured>
      <CompactList items={selected} />
      <LinkRow>
        <TextLink as={Link} to="/speaking">See all talks and webinars</TextLink>
      </LinkRow>

      <Show>
        <SubHeading>AWS Cloud Operations Show</SubHeading>
        <Text>I created and host this livestream with senior AWS technical leaders, every two weeks.</Text>
        <LinkRow><TextLink href={showUrl} {...external}>Watch episodes</TextLink></LinkRow>
      </Show>
    </Inner>
  </Section>
);

export default Speaking;
