import React from 'react';
import styled from 'styled-components';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faLinkedin, faGithub, faBluesky } from '@fortawesome/free-brands-svg-icons';
import { Button, Inner, external } from './ui';
import { email, linkedIn } from '../data/profile';

const Wrap = styled.footer`
  background: ${({ theme }) => theme.colors.navy};
  color: #fff;
  padding: 4rem 2rem 2rem;

  @media (max-width: 760px) {
    padding: 3rem 1.25rem 1.5rem;
  }
`;

const Contact = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 1.5rem 3rem;
  margin-bottom: 3.5rem;
`;

const Title = styled.h2`
  font-size: clamp(1.6rem, 3vw, 2.2rem);
  font-weight: 600;
  letter-spacing: -0.025em;
  line-height: 1.2;
  margin: 0;
`;

const Bottom = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
  padding-top: 1.25rem;
  border-top: 1px solid rgba(255, 255, 255, 0.2);
  font-size: 0.9rem;
  color: #C3CEDB;
`;

const Social = styled.div`
  display: flex;
  font-size: 1.2rem;

  a {
    padding: 0.6rem;
  }

  a:hover {
    color: #fff;
  }
`;

const Footer = () => (
  <Wrap id="contact">
    <Inner>
      <Contact>
        <Title>Let’s talk.</Title>
        <Button $dark href={`mailto:${email}`}>{email}</Button>
      </Contact>
      <Bottom>
        <span>© {new Date().getFullYear()} Imaya Kumar Jagannathan</span>
        <Social>
          <a href={linkedIn} {...external} aria-label="LinkedIn"><FontAwesomeIcon icon={faLinkedin} /></a>
          <a href="https://github.com/awsimaya" {...external} aria-label="GitHub"><FontAwesomeIcon icon={faGithub} /></a>
          <a href="https://bsky.app/profile/imayakumar.com" {...external} aria-label="Bluesky"><FontAwesomeIcon icon={faBluesky} /></a>
        </Social>
      </Bottom>
    </Inner>
  </Wrap>
);

export default Footer;
