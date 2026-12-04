/* Shared site config + header/footer/floating buttons. Edit values here until admin settings load from Supabase. */
window.SITARA = {
  name: 'Le Sitara', tagline: 'The Heritage Courtyard Homestay',
  whatsapp: '918428547800', phoneDisplay: '+91 8428547800', landline: '04652 324611',
  email: 'hotellesitara@gmail.com', instagram: '#', // TODO: set official Instagram URL
  waMessage: 'Hello Le Sitara, I would like to know more about your rooms and booking availability.'
};
(function () {
  const S = window.SITARA, page = location.pathname.split('/').pop() || 'index.html';
  const links = [['index.html','Home'],['about.html','About'],['rooms.html','Rooms'],['tourist-places.html','Explore'],['blog.html','Blog'],['contact.html','Contact']];
  const nav = links.map(([h,t]) => `<li><a href="${h}"${h===page?' aria-current="page"':''}>${t}</a></li>`).join('');
  const header = document.getElementById('site-header');
  if (header) {
    header.innerHTML = `
<div class="container nav">

  <!-- Le Sitara Logo -->
  <a class="logo" href="index.html" aria-label="Le Sitara Home">
    <img src="assets/logo/logo.png" alt="Le Sitara - The Heritage Courtyard Homestay">
<span class="logo-text">
        <strong>LE SITARA</strong>
        <small>THE HERITAGE COURTYARD HOMESTAY</small>
    </span>
  </a>

  <!-- Mobile Menu Button -->
  <button class="nav-toggle"
    aria-label="Toggle menu"
    aria-expanded="false"
    aria-controls="nav-links">
    <span></span>
  </button>

  <!-- Navigation -->
  <ul class="nav-links" id="nav-links">
    ${nav}
    <li><a class="btn btn-primary" href="booking.html">Book Your Stay</a></li>
  </ul>

</div>`;
    const btn = header.querySelector('.nav-toggle');
    btn.addEventListener('click', () => { const o = header.classList.toggle('nav-open'); btn.setAttribute('aria-expanded', o); });
    header.querySelectorAll('.nav-links a').forEach(a => a.addEventListener('click', () => header.classList.remove('nav-open')));
    const onScroll = () => header.classList.toggle('scrolled', scrollY > 40);
    addEventListener('scroll', onScroll, { passive: true }); onScroll();
  }
  const footer = document.getElementById('site-footer');
  if (footer) footer.innerHTML = `<div class="container"><div class="footer-grid">
    <div><h3>Le Sitara</h3><p>A heritage courtyard homestay in Kanyakumari, Tamil Nadu — traditional hospitality, greenery and quiet.</p></div>
    <div><h3>Explore</h3><ul>${links.map(([h,t])=>`<li><a href="${h}">${t}</a></li>`).join('')}<li><a href="booking.html">Booking</a></li></ul></div>
    <div><h3>Contact</h3><ul><li><a href="tel:+918428547800">${S.phoneDisplay}</a></li><li><a href="tel:04652324611">${S.landline}</a></li><li><a href="mailto:${S.email}">${S.email}</a></li><li>Kanyakumari, Tamil Nadu, India</li></ul></div>
    <div><h3>Follow</h3><ul><li><a href="${S.instagram}" target="_blank" rel="noopener">Instagram</a></li><li><a href="https://wa.me/${S.whatsapp}" target="_blank" rel="noopener">WhatsApp</a></li></ul></div>
    </div><p class="copy">© ${new Date().getFullYear()} Le Sitara – The Heritage Courtyard Homestay. All rights reserved.</p></div>`;
  const floats = document.createElement('div'); floats.className = 'floats';
  floats.innerHTML = `<a class="float wa" href="https://wa.me/${S.whatsapp}?text=${encodeURIComponent(S.waMessage)}" target="_blank" rel="noopener" aria-label="Chat with Le Sitara on WhatsApp"><svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 0 0-8.6 15l-1.3 4.8 4.9-1.3A10 10 0 1 0 12 2Zm5.2 14.1c-.2.6-1.300 1.200-1.800 1.200-.5.100-1.100.100-1.800-.1-.4-.1-1-.3-1.700-.6-3-1.300-4.900-4.300-5-4.500-.1-.2-1.200-1.600-1.200-3s.8-2.100 1-2.400c.3-.3.600-.3.800-.3h.6c.2 0 .4 0 .6.500l.9 2.100c.1.200.1.400 0 .5l-.3.500-.4.400c-.1.200-.3.300-.1.600.2.300.8 1.300 1.700 2.100 1.200 1 2.100 1.300 2.400 1.500.3.100.5.100.6-.1l.9-1c.2-.3.400-.2.600-.1l2 1c.3.100.5.200.5.300.1.100.1.700-.1 1.300Z"/></svg></a>
    <a class="float ig" href="${S.instagram}" target="_blank" rel="noopener" aria-label="Le Sitara on Instagram"><svg viewBox="0 0 24 24"><path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7Zm5 3.500a4.500 4.500 0 1 1 0 9 4.500 4.500 0 0 1 0-9Zm0 2a2.500 2.500 0 1 0 0 5 2.500 2.500 0 0 0 0-5Zm5.200-3.200a1.100 1.100 0 1 1 0 2.200 1.100 1.100 0 0 1 0-2.200Z"/></svg></a>`;
  document.body.appendChild(floats);
  const io = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .15 }) : null;
  document.querySelectorAll('.reveal').forEach(el => io ? io.observe(el) : el.classList.add('in'));
})();
