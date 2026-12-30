import styled, { css } from 'styled-components';

// Shared layout and text styles used by every page.

export const Section = styled.section`
  padding: 5rem 2rem;
  background: ${({ $band, theme }) => ($band ? theme.colors.band : 'transparent')};

  @media (max-width: 760px) {
    padding: 3.25rem 1.25rem;
  }
`;

export const Inner = styled.div`
  max-width: 1080px;
  margin: 0 auto;
`;

export const Heading = styled.h2`
  font-size: clamp(1.75rem, 3.2vw, 2.4rem);
  font-weight: 600;
  line-height: 1.15;
  letter-spacing: -0.025em;
  color: ${({ theme }) => theme.colors.ink};
  margin: 0 0 2.5rem 0;
  max-width: 24ch;
  text-wrap: balance;
`;

export const SubHeading = styled.h3`
  font-size: 1.25rem;
  font-weight: 600;
  line-height: 1.3;
  letter-spacing: -0.012em;
  color: ${({ theme }) => theme.colors.ink};
  margin: 0 0 0.6rem 0;
`;

export const Text = styled.p`
  font-size: 1rem;
  line-height: 1.65;
  color: ${({ theme }) => theme.colors.inkSoft};
  margin: 0 0 1rem 0;
  max-width: 62ch;

  &:last-child {
    margin-bottom: 0;
  }
`;

const link = css`
  font-weight: 600;
  color: ${({ theme }) => theme.colors.accent};
  text-decoration: underline;
  text-decoration-thickness: 1px;
  text-underline-offset: 4px;

  &:hover {
    color: ${({ theme }) => theme.colors.accentDark};
    text-decoration-thickness: 2px;
  }
`;

export const TextLink = styled.a`${link}`;

export const LinkRow = styled.p`
  display: flex;
  flex-wrap: wrap;
  gap: 0.6rem 1.5rem;
  margin: 1.25rem 0 0 0;
`;

export const Button = styled.a`
  display: inline-block;
  padding: 0.8rem 1.35rem;
  border: 1px solid ${({ $dark, theme }) => ($dark ? '#fff' : theme.colors.accent)};
  border-radius: ${({ theme }) => theme.radius};
  background: ${({ $quiet, theme }) => ($quiet ? 'transparent' : theme.colors.accent)};
  color: ${({ $quiet, theme }) => ($quiet ? theme.colors.accent : '#fff')};
  font-family: inherit;
  font-size: 0.98rem;
  font-weight: 600;
  cursor: pointer;

  &:hover {
    background: ${({ $quiet, theme }) => ($quiet ? theme.colors.band : theme.colors.accentDark)};
  }

  ${({ $dark, theme }) => $dark && css`
    background: #fff;
    color: ${theme.colors.navy};

    &:hover {
      background: ${theme.colors.band};
    }
  `}
`;

export const external = { target: '_blank', rel: 'noopener noreferrer' };
