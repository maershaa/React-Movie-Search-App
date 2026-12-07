import styled from '@emotion/styled';

const HeaderWrapper = styled.header`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  row-gap: 12px;

  padding: 12px 0;
  margin-bottom: 12px;

  .header__logo {
    font-size: 1.4rem;
    font-weight: 700;
    color: var(--text-color);
  }

  .logo-accent {
    color: var(--primary-color);
  }

  /* Навигация на второй строке, на всю ширину */
  .header__nav {
    order: 3;
    width: 100%;
    padding-top: 8px;
    border-top: 1px solid var(--border-color);
  }

  .nav-list {
    display: flex;
    align-items: center;
    justify-content: space-around;
    list-style: none;
  }

  .nav-item a {
    display: block;
    font-size: 1rem;
    font-weight: 700;
    -webkit-tap-highlight-color: transparent;
  }

  .nav-item a,
  .nav-item a:hover {
    color: var(--text-color);
  }

  .nav-item a span {
    display: inline-block;
    padding: 8px 16px;
    border-radius: 999px;
    transition:
      background-color 0.2s ease,
      color 0.2s ease,
      opacity 0.2s ease;
  }

  .nav-item a .active {
    color: var(--primary-color);
    background-color: rgba(233, 90, 30, 0.14);
  }

  .nav-item a:active span {
    opacity: 0.6;
  }

  .header__actions {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 12px;
  }

  .header__actions button,
  .user-profile {
    display: flex;
    align-items: center;
    justify-content: center;
    min-width: 44px;
    height: 44px;
  }

  .header__actions button {
    background-color: transparent;
  }

  .header__actions svg {
    width: 24px;
    height: 24px;
    color: var(--theme-icon-color);

    transition:
      transform 0.3s ease,
      color 0.3s ease;
  }

  .header__actions button:active svg {
    transform: scale(0.9);
  }

  /* ===== Большие телефоны ===== */
  @media (min-width: 400px) {
    .header__logo {
      font-size: 1.6rem;
    }
  }

  /* ===== Планшеты и десктоп ===== */
  @media (min-width: 768px) {
    flex-wrap: nowrap;
    justify-content: space-around;
    row-gap: 0;

    padding: 20px;
    margin-bottom: 20px;

    .header__logo {
      margin-right: auto;
      font-size: 2rem;
    }

    .header__nav {
      order: 0;
      width: auto;
      padding-top: 0;
      border-top: none;
    }

    .nav-list {
      justify-content: center;
      gap: 10px;
    }

    .nav-item a {
      display: inline;
      font-size: 1.2rem;
    }

    .nav-item a span {
      padding: 0;
      border-radius: 0;
    }

    .nav-item a .active {
      background-color: transparent;
    }

    .nav-item a .active::after {
      content: '';
      display: block;
      height: 2px;
      background-color: var(--primary-color);
    }

    .header__actions {
      gap: 20px;
      margin-left: 5%;
    }

    .header__actions button,
    .user-profile {
      min-width: 0;
      height: 40px;
    }
  }

  /* ===== Ховер только там, где есть мышь ===== */
  @media (hover: hover) {
    .nav-item a:hover {
      color: var(--accent-color);
    }

    .header__actions button svg:hover {
      filter: drop-shadow(0 0 8px var(--theme-icon-color));
      transform: rotate(45deg);
    }
  }
`;

export { HeaderWrapper };
