import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import styled, { ThemeProvider } from 'styled-components';
import ReactGA from 'react-ga4';
import theme from './theme';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Resume from './pages/Resume';
import AllTalks from './pages/AllTalks';

const NAME = 'Imaya Kumar Jagannathan';
const titles = {
  '/resume': `Résumé | ${NAME}`,
  '/speaking': `Talks and articles | ${NAME}`,
};

function ScrollToTopOrHash() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    document.title = titles[pathname] || `${NAME} | Solutions architecture leader`;
    ReactGA.send({ hitType: 'pageview', page: pathname + hash });
    if (hash) {
      const el = document.getElementById(hash.slice(1));
      if (el) {
        el.scrollIntoView();
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

const AppContainer = styled.div`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
`;

const MainContent = styled.main`
  flex: 1;
`;

function App() {
  return (
    <ThemeProvider theme={theme}>
      <Router>
        <AppContainer>
          <ScrollToTopOrHash />
          <Navbar />
          <MainContent>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/resume" element={<Resume />} />
              <Route path="/speaking" element={<AllTalks />} />
            </Routes>
          </MainContent>
          <Footer />
        </AppContainer>
      </Router>
    </ThemeProvider>
  );
}

export default App;
