import { FaGithub, FaLinkedin } from 'react-icons/fa';
import {
  FooterWrapper,
  Main,
  Logo,
  Tagline,
  Socials,
  SocialLink,
  Bottom,
  TMDBIcon,
} from './Footer.styled';

const Footer = () => {
  return (
    <FooterWrapper>
      <Main>
        <Logo>
          <span>Movie</span>Pulse
        </Logo>

        <Tagline>
          Discover movies and series with TMDB-powered search and smart browsing
          experience.
        </Tagline>

        <Socials>
          <li>
            <SocialLink
              href="https://github.com/maershaa"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              <FaGithub aria-hidden="true" />
            </SocialLink>
          </li>

          <li>
            <SocialLink
              href="https://www.linkedin.com/in/valeriiayefremova/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <FaLinkedin aria-hidden="true" />
            </SocialLink>
          </li>
        </Socials>
      </Main>
      <Bottom>
        <p>© 2026 MoviePulse. Built as a portfolio project.</p>
        <p>
          This product uses the TMDB API but is not endorsed or certified by
          TMDB.
        </p>
        <a
          href="https://www.themoviedb.org/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="The Movie Database (TMDB)"
        >
          <TMDBIcon aria-hidden="true" />
        </a>
      </Bottom>
    </FooterWrapper>
  );
};

export { Footer };
