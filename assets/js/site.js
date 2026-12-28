// Header and footer for every page.
// Change a menu link, address or social link HERE, once.
(() => {
  const NAV = [
    ['index.html', 'Home'],
    ['calendar.html', 'Calendar'],
    ['trips.html', 'Trips'],
    ['community.html', 'Events'],
    ['arghya.html', 'Arghya']
  ];
  const page = location.pathname.split('/').pop() || 'index.html';
  const links = NAV.map(([href, label]) =>
    `<a href="${href}"${href === page ? ' aria-current="page"' : ''}>${label}</a>`).join('');

  const header = `
<header class="site-header">
  <img src="assets/images/header-logo.png"
     alt="Jin Shasan Prabhavna Sangh, Jain Youth Karnal"
     class="header-logo">
  <nav>${links}</nav>
</header>`;

  const footer = `
<footer class="footer">
  <div class="container footer-grid">
    <div class="footer-identity">
      <div class="footer-brand">
        <img
          src="logo.png"
          alt="Jin Shasan Prabhavna Sangh - Jain Youth Karnal"
          class="footer-logo"
        >
      </div>

      <div class="footer-find-us">
        <p class="footer-title">FIND US</p>

        <p class="footer-mandir-name">
          <strong>Shree Digamber Jain Mandir</strong>
        </p>

        <p class="footer-address">
          Mitthan Mohalla, Kunjpura Road,<br>
          Karnal, Haryana 132001
        </p>

        <div class="footer-mandir-map">
          <iframe
            title="Find us - Shree Digamber Jain Mandir, Karnal"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3466.2855478858646!2d76.9909295!3d29.6824999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390e70168d5e6691%3A0xe28126bda7ad3a7d!2sShree%20Digamber%20Jain%20Mandir!5e0!3m2!1sen!2sin!4v1792915605422!5m2!1sen!2sin"
            loading="lazy"
            referrerpolicy="strict-origin-when-cross-origin"
            allowfullscreen>
          </iframe>
        </div>

        <a
          href="https://share.google/tR5QPo4lzuzhaojf9"
          target="_blank"
          rel="noopener noreferrer"
          class="footer-map-link">
          Get Directions on Google Maps ↗
        </a>
      </div>
    </div>
    <div class="footer-links-col">
      <nav class="footer-explore" aria-label="Explore">
        <p class="footer-title">Explore</p>

        <a href="index.html#quick-access">Quick Access</a>
        <a href="community.html">Community</a>
        <a href="calendar.html">Calendar</a>
        <a href="trips.html">Monthly Trips</a>
        <a href="arghya.html">Arghya</a>
      </nav>
    </div>
    <div class="footer-connect">
      <p class="footer-title">Community</p>

      <a href="mailto:jainyouthkarnal@gmail.com?subject=I%20want%20to%20join" class="footer-join">Join Us</a>

      <div class="footer-socials">

        <a
          class="footer-social"
          href="https://www.instagram.com/jainyouth.karnal/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Visit Jain Youth Karnal on Instagram">
          <img src="assets/social/instagram.png" alt="">
          <span class="social-text">
            <small>INSTAGRAM</small>
            <b>@jainyouth.karnal</b>
          </span>
        </a>

        <a
          class="footer-social"
          href="https://www.youtube.com/@jainyouth.karnal"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Visit Jain Youth Karnal on YouTube">
          <img src="assets/social/youtube.png" alt="">
          <span class="social-text">
            <small>YOUTUBE</small>
            <b>@jainyouth.karnal</b>
          </span>
        </a>

        <a
          class="footer-social footer-email"
          href="https://mail.google.com/mail/?view=cm&amp;fs=1&amp;to=jainyouthkarnal@gmail.com"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Email Jain Youth Karnal">
          <svg
            class="footer-email-icon" width="32" height="32"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 48 48"
            aria-hidden="true">
            <path fill="#4285F4" d="M6 12v24h7V20L6 12z"/>
            <path fill="#34A853" d="M35 36h7V12l-7 8v16z"/>
            <path fill="#FBBC04" d="M35 12v8l7-8v-1c0-2-2-3-4-2l-3 3z"/>
            <path fill="#EA4335" d="M6 11v1l7 8 11 8 11-8v-8L24 19 6 11z"/>
            <path fill="#C5221F" d="M6 11l7 9v-8l-3-2c-2-1-4 0-4 1z"/>
          </svg>
          <span class="social-text">
            <small>EMAIL US</small>
            <b>jainyouthkarnal@gmail.com</b>
          </span>
        </a>

      </div>
    </div>
  </div>
  <div class="container footer-bottom">
    <span>© ${new Date().getFullYear()} Jain Youth Karnal</span>
  </div>
</footer>`;

  // Five-colour Jain flag-inspired accent above the shared footer.
  const jainFlagBar = `
<div class="jain-flag-bar" aria-hidden="true">
  <span class="jain-flag-bar__segment jain-flag-bar__segment--red"></span>
  <span class="jain-flag-bar__segment jain-flag-bar__segment--yellow"></span>
  <span class="jain-flag-bar__segment jain-flag-bar__segment--white"></span>
  <span class="jain-flag-bar__segment jain-flag-bar__segment--green"></span>
  <span class="jain-flag-bar__segment jain-flag-bar__segment--blue"></span>
</div>`;

  document.getElementById('site-header').outerHTML = header;
  document.getElementById('site-footer').outerHTML = `${jainFlagBar}${footer}`;

  // If logo.png is missing, show the logo from favicon.svg instead.
  document.querySelectorAll('img[src="assets/logo.png"]').forEach(img => {
    img.onerror = () => { img.onerror = null; img.src = 'assets/favicon.svg'; img.classList.add('logo-fallback'); };
    img.src = 'assets/logo.png';
  });
})();
