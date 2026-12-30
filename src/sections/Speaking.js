import React from 'react';
import { Link } from 'react-router-dom';
import styled from 'styled-components';
import CompactList from '../components/CompactList';
import { Heading, Inner, LinkRow, Section, SubHeading, Text, TextLink, external } from '../components/ui';
import { bookUrl } from '../data/profile';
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

const Pair = styled.div`
  display: grid;
  grid-template-columns: 1.4fr 1fr;
  gap: 3rem 4rem;
  margin-top: 4rem;

  @media (max-width: 760px) {
    grid-template-columns: 1fr;
    margin-top: 3rem;
  }
`;

const Book = styled.div`
  display: grid;
  grid-template-columns: 130px 1fr;
  gap: 1.75rem;
  align-items: start;

  img {
    display: block;
    width: 100%;
    border-radius: 3px;
  }

  @media (max-width: 480px) {
    grid-template-columns: 90px 1fr;
    gap: 1.1rem;
  }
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
        <TextLink as={Link} to="/speaking">See all talks, webinars and articles</TextLink>
      </LinkRow>

      {/* ids keep old #writing and #book links working */}
      <Pair id="writing">
        <Book id="book">
          <a href={bookUrl} {...external}><img src="/images/book-cover.jpg" alt="Cover of Building Resilient Architectures on AWS" /></a>
          <div>
            <SubHeading>Building Resilient Architectures on AWS</SubHeading>
            <Text>
              I co-wrote this 15-chapter guide to designing systems that survive failure, from auto scaling to chaos
              engineering and disaster recovery.
            </Text>
            <LinkRow><TextLink href={bookUrl} {...external}>View on Amazon</TextLink></LinkRow>
          </div>
        </Book>
        <div>
          <SubHeading>AWS Cloud Operations Show</SubHeading>
          <Text>I created and host this livestream with senior AWS technical leaders, every two weeks.</Text>
          <LinkRow><TextLink href={showUrl} {...external}>Watch episodes</TextLink></LinkRow>
        </div>
      </Pair>
    </Inner>
  </Section>
);

export default Speaking;
