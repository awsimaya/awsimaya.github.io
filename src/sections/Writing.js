import React from 'react';
import { Link } from 'react-router-dom';
import styled from 'styled-components';
import CompactList from '../components/CompactList';
import { Heading, Inner, LinkRow, Section, SubHeading, Text, TextLink, external } from '../components/ui';
import { blogs } from '../data/blogs';
import { bookUrl } from '../data/profile';

const Intro = styled(Text)`
  margin-bottom: 1.5rem;
`;

const Book = styled.div`
  display: grid;
  grid-template-columns: 130px 1fr;
  gap: 1.75rem;
  align-items: start;
  margin-top: 4rem;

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

// Picked by a piece of each post's link, newest first.
const selected = [
  'achieve-multi-cloud-observability',
  'natural-language-powered-by-amazon-bedrock',
  'monitoring-gpu-workloads-on-amazon-eks',
  'announcing-aws-observability-accelerator',
  'amazon-managed-service-for-prometheus-is-now-generally-available',
  'wealthfront-utilizes-aws-x-ray',
].map((slug) => blogs.find((post) => post.href.includes(slug)));

const Writing = () => (
  <Section id="writing" $band>
    <Inner>
      <Heading>{blogs.length} AWS blog posts and a book</Heading>
      <Intro>
        I have written and co-written posts on the official AWS blogs since 2020, including the launch posts for
        Amazon Managed Service for Prometheus and Amazon Managed Grafana.
      </Intro>
      <CompactList items={selected} />
      <LinkRow>
        <TextLink as={Link} to="/speaking#blogs">See all {blogs.length} blog posts</TextLink>
      </LinkRow>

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
    </Inner>
  </Section>
);

export default Writing;
