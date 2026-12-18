// ==UserScript==
// @name         PoE 2 Trade — Compact Header
// @namespace    skullcrabster/poe2
// @version      1.2.0
// @description  Оставляет компактную шапку с логотипом и вкладками трейда, скрывает футер.
// @match        https://pathofexile2.com/trade
// @match        https://pathofexile2.com/trade?*
// @match        https://pathofexile2.com/trade/*
// @run-at       document-start
// @grant        GM_addStyle
// @noframes
// @updateURL    https://raw.githubusercontent.com/nikolayastakhov/poe2-trade-fixes-updates/main/poe2-compact-header.meta.js
// @downloadURL  https://raw.githubusercontent.com/nikolayastakhov/poe2-trade-fixes-updates/main/poe2-compact-header.user.js
// ==/UserScript==

GM_addStyle(`
/* @match ограничивает страницы. Вкладки трейда могут появиться позже самой шапки. */
#app {
  padding-bottom: 50px;

  & > .account-bar,
  & > .poe2-nav > .poe2-nav__nav-section,
  & > footer.footer {
    display: none !important;
  }

  & > .poe2-nav {
    display: block;
    position: relative;
    width: 100%;
    max-width: 1520px;
    min-width: 0;
    height: auto;
    min-height: 58px;
    margin: 35px auto 0;
    padding: 0;
    background: none;
    container: trade-header / inline-size;
  }

  & .poe2-nav__breadcrumbs {
    position: relative;
    margin: 0;
    padding-inline: clamp(44px, 5cqw, 80px);
  }

  & .poe2-nav__breadcrumbs::before {
    content: "";
    position: absolute;
    inset: -1px 2% auto;
    height: 2px;
    background: linear-gradient(90deg, transparent, #755c38 6%, #b59964 50%, #755c38 94%, transparent);
    box-shadow: 0 1px 2px #090503;
    pointer-events: none;
  }

  & .poe2-nav__logo-container {
    display: block;
    position: absolute;
    z-index: 1;
    top: 50%;
    left: 50%;
    width: 124px;
    height: 88px;
    transform: translate(-50%, -50%);
    margin: 0;
  }

  & .poe2-nav__logo {
    position: absolute;
    top: 50%;
    left: 50%;
    height: 124px;
    width: auto;
    max-width: none;
    transform: translate(-50%, -46%);
  }

  & .trade__main > .top {
    margin-top: 26px;
  }

  @container trade-header (width < 1080px) {
    & .trade__navigation a {
      padding-inline: 9px;
      font-size: 15px;
    }
    & .poe2-nav__logo {
      height: 100px;
    }
    & .poe2-nav__logo-container {
      width: 100px;
      height: 70px;
    }
  }

  /* В узком окне ставим логотип над вкладками. */
  @container trade-header (width < 880px) {
    & > .poe2-nav:not(:has(> .poe2-nav__breadcrumbs)) > .poe2-nav__logo-container {
      margin-bottom: 61px;
    }
    & .poe2-nav__logo-container {
      position: relative;
      top: auto;
      transform: translateX(-50%);
    }
    & .trade__navigation,
    & .trade__navigation > ul {
      flex-wrap: wrap;
      row-gap: 6px;
      justify-content: center;
    }
    & .poe2-nav__breadcrumbs {
      height: auto;
      min-height: 61px;
      padding-inline: 5%;
    }
  }
}
`);

(() => {
  const observer = new MutationObserver(updateLogo);

  // Сохраняем обычное поведение ссылки, даже если у сайта есть свой обработчик.
  function followLink(event) {
    event.stopPropagation();
  }

  function updateLogo() {
    observer.disconnect();
    const logo = document.querySelector('#app > .poe2-nav > a.poe2-nav__logo-container');
    if (!logo) {
      observer.observe(document, { childList: true, subtree: true });
      return;
    }

    if (logo.getAttribute('href') !== '/trade') logo.setAttribute('href', '/trade');
    logo.addEventListener('click', followLink, true);
    observer.observe(logo, { attributeFilter: ['href'] });

    // Следим за заменой ссылки и её родителей, не просматривая изменения выдачи.
    for (let parent = logo.parentElement; parent; parent = parent.parentElement) {
      observer.observe(parent, { childList: true });
    }
  }

  updateLogo();
})();
