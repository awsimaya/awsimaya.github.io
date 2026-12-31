import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import styled, { css } from 'styled-components';

const Nav = styled.nav`
  position: sticky;
  top: 0;
  z-index: 100;
  background: ${({ theme }) => theme.colors.background};
  border-bottom: 1px solid ${({ theme }) => theme.colors.line};
`;

const NavInner = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
  box-sizing: content-box;
  max-width: 1080px;
  height: 64px;
  margin: 0 auto;
  padding: 0 2rem;

  @media (max-width: 760px) {
    padding: 0 1.25rem;
  }
`;

const Brand = styled(Link)`
  font-size: 1.05rem;
  font-weight: 700;
  letter-spacing: -0.015em;
  color: ${({ theme }) => theme.colors.ink};
  white-space: nowrap;
`;

const MenuButton = styled.button`
  display: none;
  min-height: 44px;
  padding: 0 0.9rem;
  background: none;
  border: 1px solid ${({ theme }) => theme.colors.line};
  border-radius: ${({ theme }) => theme.radius};
  font: inherit;
  font-size: 0.95rem;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.ink};
  cursor: pointer;

  @media (max-width: 760px) {
    display: block;
  }
`;

const NavList = styled.ul`
  display: flex;
  gap: 1.75rem;
  list-style: none;
  margin: 0;
  padding: 0;

  @media (max-width: 760px) {
    display: ${({ $open }) => ($open ? 'block' : 'none')};
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    padding: 0.5rem 1.25rem 1rem;
    background: ${({ theme }) => theme.colors.background};
    border-bottom: 1px solid ${({ theme }) => theme.colors.line};
  }
`;

const item = css`
  display: block;
  padding: 0.6rem 0;
  font-size: 0.95rem;
  font-weight: 500;
  color: ${({ $active, theme }) => ($active ? theme.colors.accent : theme.colors.inkSoft)};

  &:hover {
    color: ${({ theme }) => theme.colors.accent};
  }
`;

const NavAnchor = styled.a`${item}`;
const NavRoute = styled(Link)`${item}`;

const sections = [
  { id: 'leadership', label: 'Leadership' },
  { id: 'work', label: 'Work' },
  { id: 'experience', label: 'Experience' },
  { id: 'speaking', label: 'Speaking' },
  { id: 'writing', label: 'Writing' },
];

const Navbar = () => {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  const base = pathname === '/' ? '' : '/';

  return (
    <Nav>
      <NavInner>
        <Brand to="/" onClick={close}>Imaya Kumar</Brand>
        <MenuButton type="button" aria-expanded={open} aria-controls="site-menu" onClick={() => setOpen(!open)}>
          {open ? 'Close' : 'Menu'}
        </MenuButton>
        <NavList id="site-menu" $open={open}>
          {sections.map((s) => (
            <li key={s.id}>
              <NavAnchor href={`${base}#${s.id}`} onClick={close}>{s.label}</NavAnchor>
            </li>
          ))}
          <li>
            <NavRoute to="/resume" $active={pathname.startsWith('/resume')} onClick={close}>Résumé</NavRoute>
          </li>
          <li>
            <NavAnchor href={`${base}#contact`} onClick={close}>Contact</NavAnchor>
          </li>
        </NavList>
      </NavInner>
    </Nav>
  );
};

export default Navbar;
