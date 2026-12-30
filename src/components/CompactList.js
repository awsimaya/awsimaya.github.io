import React from 'react';
import styled from 'styled-components';
import { external } from './ui';

const Group = styled.div`
  display: grid;
  grid-template-columns: 5.5rem 1fr;
  padding: 0.7rem 0;
  border-top: 1px solid ${({ theme }) => theme.colors.line};

  @media (max-width: 600px) {
    grid-template-columns: 1fr;
  }
`;

const Year = styled.p`
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  color: ${({ theme }) => theme.colors.ink};
  margin: 0;
  padding: 0.35rem 0;
  line-height: 1.5;
`;

const Items = styled.ul`
  list-style: none;
  margin: 0;
  padding: 0;
  grid-column: -2 / -1;
`;

const Row = styled.a`
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 0.1rem 1.5rem;
  padding: 0.35rem 0;
  line-height: 1.5;

  @media (max-width: 600px) {
    flex-direction: column;
  }
`;

const Title = styled.span`
  color: ${({ $linked, theme }) => ($linked ? theme.colors.accent : theme.colors.ink)};

  a:hover & {
    text-decoration: underline;
    text-underline-offset: 4px;
  }
`;

const Meta = styled.span`
  font-size: 0.9rem;
  color: ${({ theme }) => theme.colors.muted};
  flex-shrink: 0;
`;

// Groups items by `year` in the order given, so keep arrays newest first.
// Items without a year show no year label; items without an href show as text.
const groupByYear = (items) =>
  items.reduce((groups, item) => {
    const last = groups[groups.length - 1];
    if (last && last.year === item.year) {
      last.items.push(item);
    } else {
      groups.push({ year: item.year, items: [item] });
    }
    return groups;
  }, []);

const CompactList = ({ items }) => (
  <div>
    {groupByYear(items).map((group) => (
      <Group key={group.year || 'undated'}>
        {group.year && <Year>{group.year}</Year>}
        <Items>
          {group.items.map((item) => (
            <li key={item.href || item.title}>
              <Row as={item.href ? 'a' : 'div'} href={item.href} {...(item.href ? external : {})}>
                <Title $linked={Boolean(item.href)}>{item.title}</Title>
                {item.meta && <Meta>{item.meta}</Meta>}
              </Row>
            </li>
          ))}
        </Items>
      </Group>
    ))}
  </div>
);

export default CompactList;
