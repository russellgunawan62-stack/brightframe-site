import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

import SplitText from './components/reactbits/SplitText.jsx';
import SpotlightCard from './components/reactbits/SpotlightCard.jsx';
import Magnet from './components/reactbits/Magnet.jsx';
import Aurora from './components/reactbits/Aurora.jsx';
import TiltedCard from './components/reactbits/TiltedCard.jsx';
import ScrollVelocity from './components/reactbits/ScrollVelocity.jsx';

import { useSmoothScroll, scrollToHash, prefersReducedMotion } from './lib/smoothScroll.js';
import { CONTACT, NAV, INDUSTRIES, WORK, FEATURES, PLANS, STEPS, FAQS } from './data.js';

gsap.registerPlugin(ScrollTrigger, useGSAP);

/* ---------- small pieces ---------- */

const ICONS = {
  bolt: <path d="M13 2L4 14h7l-1 8 9-12h-7z" />,
  phone: <><rect x="7" y="2" width="10" height="20" rx="2" /><path d="M11 18h2" /></>,
  pen: <><path d="M4 20h4l10-10-4-4L4 16z" /><path d="M13 7l4 4" /></>,
  search: <><circle cx="11" cy="11" r="7" /><path d="M20 20l-4-4" /></>,
  shield: <path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" />,
  chat: <path d="M4 20l1.5-4A8 8 0 1 1 8 18.5z" />,
  check: <path d="M5 12l5 5 9-10" />,
  arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
  ig: <><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" /></>
};

const Icon = ({ name, size = 22, stroke = 1.8 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={stroke}
    strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{ICONS[name]}</svg>
);

const Logo = () => (
  <a href="#top" className="logo" aria-label="Brightframe, ke atas">
    <svg width="28" height="28" viewBox="0 0 28 28" aria-hidden="true">
      <rect x="2" y="2" width="24" height="24" rx="6" fill="none" stroke="var(--lime)" strokeWidth="2.5" />
      <rect x="9" y="9" width="10" height="10" rx="2" fill="var(--lime)" />
    </svg>
    <span>Brightframe</span>
  </a>
);

const Eyebrow = ({ children }) => <div className="eyebrow reveal">{children}</div>;


/** Email button that works for everyone: Gmail in the browser, the device's
 *  mail app, or copying the address (mailto alone fails without a mail app). */
function EmailMenu({ className, children }) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const wrap = useRef(null);
  useEffect(() => {
    if (!open) return;
    const close = e => { if (wrap.current && !wrap.current.contains(e.target)) setOpen(false); };
    const esc = e => e.key === 'Escape' && setOpen(false);
    document.addEventListener('pointerdown', close);
    document.addEventListener('keydown', esc);
    return () => { document.removeEventListener('pointerdown', close); document.removeEventListener('keydown', esc); };
  }, [open]);
  const copy = async () => {
    try { await navigator.clipboard.writeText(CONTACT.email); }
    catch {
      const t = document.createElement('textarea'); t.value = CONTACT.email; document.body.append(t);
      t.select(); try { document.execCommand('copy'); } catch {} t.remove();
    }
    setCopied(true); setTimeout(() => setCopied(false), 2000);
  };
  return (
    <div className="email-menu" ref={wrap}>
      <button type="button" className={className} aria-haspopup="menu" aria-expanded={open} onClick={() => setOpen(o => !o)}>
        {children}
      </button>
      {open && (
        <div className="email-menu__pop" role="menu">
          <a role="menuitem" href={CONTACT.gmailUrl} target="_blank" rel="noopener" onClick={() => setOpen(false)}>Buka di Gmail</a>
          <a role="menuitem" href={CONTACT.emailUrl} onClick={() => setOpen(false)}>Buka aplikasi email</a>
          <button role="menuitem" type="button" onClick={copy}>{copied ? 'Alamat disalin ✓' : 'Salin alamat email'}</button>
          <div className="email-menu__addr">{CONTACT.email}</div>
        </div>
      )}
    </div>
  );
}

/* ---------- sections ---------- */

function Nav() {
  const [open, setOpen] = useState(false);
  return (
    <header className="nav" data-nav>
      <nav className="nav__inner container" aria-label="Menu utama">
        <Logo />
        <div className={`nav__links ${open ? 'is-open' : ''}`}>
          {NAV.map(item => (
            <a key={item.href} href={item.href} onClick={() => setOpen(false)}>{item.label}</a>
          ))}
        </div>
        <div className="nav__actions">
          <a href="#kontak" className="btn btn--lime btn--sm">Konsultasi gratis</a>
          <button className="nav__burger" aria-label="Buka menu" aria-expanded={open} onClick={() => setOpen(o => !o)}>
            <span /><span />
          </button>
        </div>
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="hero">
      <div className="hero__bg" aria-hidden="true">
        <Aurora colorStops={['#1B3A2E', '#E8FF59', '#1F3B52']} amplitude={0.9} blend={0.6} speed={0.6}
          height={0.5} glow={0.5} brightness={0.75} opacity={0.55} mouseInteraction={false} dpr={1} />
      </div>
      <div className="hero__grain" aria-hidden="true" />
      <div className="container hero__grid">
        <div className="hero__copy">
          <div className="pill hero__pill"><span className="dot" />Studio desain &amp; pengembangan website · Indonesia</div>
          <h1 className="hero__title">
            <SplitText text="Website yang mendatangkan" tag="span" className="line" splitType="words" mask
              delay={70} duration={1.1} textAlign="left" trigger="load" />
            <SplitText text="pelanggan untuk bisnis Anda." tag="span" className="line accent" splitType="words" mask
              delay={70} duration={1.1} textAlign="left" trigger="load" />
          </h1>
          <p className="hero__lead hero-fade">
            Kami merancang, membangun, dan merawat website yang cepat dan nyaman dibuka di HP untuk klinik, toko,
            kafe, sekolah, hotel, dan perusahaan. Harga pasti mulai <b>Rp 800.000</b>, penawaran tertulis sebelum mulai.
          </p>
          <div className="hero__ctas hero-fade">
            <Magnet padding={60} magnetStrength={3}>
              <a href="#kontak" className="btn btn--lime btn--lg">Konsultasi gratis <Icon name="arrow" size={18} /></a>
            </Magnet>
            <a href="#karya" className="btn btn--ghost btn--lg">Lihat karya kami</a>
          </div>
          <ul className="hero__trust hero-fade">
            {['Penawaran & perjanjian tertulis', 'Bayar 50% di awal, 50% saat rilis', 'Domain atas nama perusahaan Anda'].map(t => (
              <li key={t}><Icon name="check" size={16} stroke={2.4} />{t}</li>
            ))}
          </ul>
        </div>
        <div className="hero__visual" aria-hidden="true">
          <div className="device device--desk" data-parallax="-0.12">
            <div className="device__bar"><i /><i /><i /><span>arunikadental.co.id</span></div>
            <img src="work/dental-desk.webp" alt="" width="1440" height="900" fetchpriority="high" />
          </div>
          <div className="device device--back" data-parallax="-0.04">
            <div className="device__bar"><i /><i /><i /><span>bajanusantara.co.id</span></div>
            <img src="work/logistics-desk.webp" alt="" width="1440" height="900" loading="lazy" />
          </div>
          <div className="device device--phone" data-parallax="-0.25">
            <img src="work/coffee-mob.webp" alt="" width="780" height="1688" loading="lazy" />
          </div>
          <div className="hero__chip">Lancar di semua HP</div>
        </div>
      </div>
    </section>
  );
}

function Marquee() {
  return (
    <section className="marquee" aria-label="Industri yang kami layani">
      <ScrollVelocity texts={[INDUSTRIES.join('  ·  ') + '  ·  ']} velocity={40} numCopies={4}
        className="marquee__text" fadeEdges skewWithVelocity={0} />
    </section>
  );
}

function Intro() {
  const cols = [
    ['Siapa kami', 'Studio kecil asal Indonesia berisi desainer dan developer. Anda berbicara langsung dengan orang yang membangun website Anda.'],
    ['Apa yang kami kerjakan', 'Company profile, landing page, toko online, dan aplikasi web custom, termasuk hosting, setup SEO, dan perawatan bulanan.'],
    ['Untuk siapa', 'UMKM dan bisnis berkembang yang ingin lebih banyak calon pelanggan dan citra profesional, tanpa tagihan agensi besar.']
  ];
  return (
    <section className="intro container">
      <h2 className="intro__statement reveal-words">
        Kami percaya website bisnis harus bekerja keras: <em>membangun kepercayaan</em>, mudah ditemukan, dan mengubah
        pengunjung menjadi pelanggan.
      </h2>
      <div className="intro__cols">
        {cols.map(([t, d]) => (
          <div key={t} className="intro__col reveal">
            <div className="eyebrow">{t}</div>
            <p>{d}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Work() {
  return (
    <section id="karya" className="work" data-work>
      <div className="work__pin" data-work-pin>
        <div className="container work__head">
          <div>
            <Eyebrow>Karya terpilih</Eyebrow>
            <h2 className="h2 reveal">Lihat langsung standar kerja kami.</h2>
          </div>
          <p className="muted reveal">Website konsep untuk brand fiktif, dibuat tim kami untuk menunjukkan kualitas di setiap paket.
            <span className="work__hint"> Gulir untuk melihat →</span></p>
        </div>
        <div className="work__track" data-work-track>
          {WORK.map((w, i) => (
            <article key={w.id} className="work__panel" style={{ '--accent': w.accent }}>
              <div className="work__media">
                <TiltedCard imageSrc={`work/${w.id}-desk.webp`} altText={`Tampilan website ${w.name}`}
                  containerHeight="100%" containerWidth="100%" imageHeight="100%" imageWidth="100%"
                  rotateAmplitude={5} scaleOnHover={1.02} showTooltip={false} flipOnClick={false}
                  gyroscope={false} radius={18} glare={0.25} shadow={0.6} />
                <img className="work__phone" src={`work/${w.id}-mob.webp`} alt="" loading="lazy" width="780" height="1688" />
              </div>
              <div className="work__info">
                <div className="work__meta"><span className="work__num">0{i + 1}</span><span className="tag">{w.pkg}</span></div>
                <h3>{w.name}</h3>
                <div className="work__kind">{w.kind}</div>
                <p className="muted">{w.goal}</p>
                <ul>{w.points.map(p => <li key={p}><Icon name="check" size={16} stroke={2.4} />{p}</li>)}</ul>
                <a className="link-arrow" href={w.href}>Buka contoh lengkap <Icon name="arrow" size={16} /></a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Features() {
  return (
    <section id="layanan" className="section container">
      <div className="section__head">
        <div>
          <Eyebrow>Sudah termasuk</Eyebrow>
          <h2 className="h2 reveal">Di setiap website, di semua paket.</h2>
        </div>
        <p className="muted reveal">Hal-hal dasar yang membuat website benar-benar bekerja untuk bisnis, tidak pernah dijual sebagai tambahan.</p>
      </div>
      <div className="features" data-stagger>
        {FEATURES.map(f => (
          <SpotlightCard key={f.title} className="feature" spotlightColor="rgba(232, 255, 89, 0.16)" spotlightSize={280}>
            <div className="feature__icon"><Icon name={f.icon} /></div>
            <h3>{f.title}</h3>
            <p>{f.text}</p>
          </SpotlightCard>
        ))}
      </div>
    </section>
  );
}

function Pricing() {
  return (
    <section id="harga" className="section section--alt">
      <div className="container">
        <div className="section__head">
          <div>
            <Eyebrow>Paket &amp; harga</Eyebrow>
            <h2 className="h2 reveal">Harga jujur dan pasti. Tanpa biaya tersembunyi.</h2>
          </div>
          <p className="muted reveal">Sekali bayar dalam rupiah, sudah termasuk domain, hosting, dan SSL tahun pertama. Penawaran tertulis sebelum pembayaran apa pun.</p>
        </div>

        <div className="plans" data-stagger>
          {PLANS.map(p => (
            <article key={p.name} className={`plan ${p.featured ? 'plan--featured' : ''}`}>
              {p.featured && <span className="plan__flag">Paling populer</span>}
              <div className="plan__tier">{p.tier}</div>
              <h3>{p.name}</h3>
              <p className="plan__desc">{p.desc}</p>
              <div className="plan__price">
                <div className="plan__was"><s>{p.was}</s><span className="save">HEMAT {p.save}%</span></div>
                <div className="plan__now">{p.price}</div>
                <div className="plan__meta">{p.meta}</div>
              </div>
              <a href="#kontak" className={`btn ${p.featured ? 'btn--dark' : 'btn--ghost'} btn--block`}>{p.cta}</a>
              <ul>{p.items.map(it => <li key={it}><Icon name="check" size={16} stroke={2.4} />{it}</li>)}</ul>
            </article>
          ))}
        </div>

        <div className="care reveal">
          <div>
            <h3>Brightframe Care <span className="muted">· opsional, bisa berhenti kapan saja</span></h3>
            <p className="muted">Perpanjangan hosting &amp; domain, backup mingguan, update keamanan, pemantauan uptime, dan hingga 1 jam perubahan konten setiap bulan.</p>
          </div>
          <div className="care__price">
            <div className="plan__was"><s>Rp 500.000 / bulan</s><span className="save">HEMAT 30%</span></div>
            <div><b>Rp 350.000</b><span className="muted"> / bulan</span></div>
          </div>
        </div>
        <p className="fineprint">Harga coret adalah harga normal; harga diskon berlaku selama masa promo. Harga belum termasuk PPN jika berlaku. Tanpa Care, perpanjangan domain &amp; hosting mulai tahun kedua sesuai biaya aktual, yang kami informasikan sejak awal.</p>
      </div>
    </section>
  );
}

function Process() {
  return (
    <section id="proses" className="section container" data-process>
      <div className="section__head">
        <div>
          <Eyebrow>Proses</Eyebrow>
          <h2 className="h2 reveal">Dari obrolan pertama sampai rilis, dalam empat langkah.</h2>
        </div>
      </div>
      <div className="steps">
        <div className="steps__rail" aria-hidden="true"><div className="steps__fill" data-process-fill /></div>
        {STEPS.map(s => (
          <div key={s.n} className="step reveal">
            <div className="step__dot" aria-hidden="true" />
            <div className="step__label">{s.n} · {s.label}</div>
            <h3>{s.title}</h3>
            <p className="muted">{s.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function FaqItem({ q, a }) {
  const [open, setOpen] = useState(false);
  const body = useRef(null);
  const first = useRef(true);
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    const el = body.current;
    gsap.to(el, {
      height: open ? 'auto' : 0, opacity: open ? 1 : 0, duration: prefersReducedMotion() ? 0 : 0.45, ease: 'power3.inOut',
      onComplete: () => ScrollTrigger.refresh()
    });
  }, [open]);
  return (
    <div className={`faq__item ${open ? 'is-open' : ''}`}>
      <button className="faq__q" aria-expanded={open} onClick={() => setOpen(o => !o)}>
        {q}<span className="faq__plus" aria-hidden="true" />
      </button>
      <div className="faq__a" ref={body} style={{ height: 0, opacity: 0 }}><p>{a}</p></div>
    </div>
  );
}

function Faq() {
  return (
    <section id="faq" className="section container faq">
      <div>
        <Eyebrow>FAQ</Eyebrow>
        <h2 className="h2 reveal">Pertanyaan yang sering diajukan.</h2>
      </div>
      <div className="faq__list reveal">{FAQS.map(f => <FaqItem key={f.q} {...f} />)}</div>
    </section>
  );
}

function Cta() {
  return (
    <section id="kontak" className="container cta-wrap">
      <div className="cta" data-cta>
        <div className="cta__copy">
          <SplitText text="Tampilkan bisnis Anda dalam bingkai terbaiknya." tag="h2" className="cta__title"
            splitType="words" mask delay={60} textAlign="left" />
          <p>Jadwalkan konsultasi gratis 30 menit. Kami tinjau website Anda saat ini (atau ide Anda) dan merekomendasikan paket yang tepat, tanpa kewajiban.</p>
        </div>
        <div className="cta__actions">
          <Magnet padding={50} magnetStrength={3}>
            <EmailMenu className="btn btn--dark btn--lg">Email kami <Icon name="arrow" size={18} /></EmailMenu>
          </Magnet>
          <a href={CONTACT.instagramUrl} className="btn btn--outline-dark btn--lg" target="_blank" rel="noopener">
            <Icon name="ig" size={18} /> DM {CONTACT.instagram}
          </a>
          <span className="cta__email">{CONTACT.email}</span>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__brand">
          <Logo />
          <p className="muted">Website untuk bisnis Indonesia.</p>
        </div>
        <div><b>Jelajahi</b>{NAV.map(n => <a key={n.href} href={n.href}>{n.label}</a>)}</div>
        <div><b>Kontak</b><EmailMenu className="footer__email">{CONTACT.email}</EmailMenu><a href={CONTACT.instagramUrl} target="_blank" rel="noopener">Instagram {CONTACT.instagram}</a></div>
      </div>
      <div className="container footer__base">© 2026 Brightframe. Contoh website yang ditampilkan adalah konsep untuk brand fiktif.</div>
    </footer>
  );
}

/* ---------- page + animation orchestration ---------- */

export default function App() {
  const root = useRef(null);
  useSmoothScroll();

  // Route every in-page anchor through Lenis.
  useEffect(() => {
    const onClick = e => {
      const a = e.target.closest('a[href^="#"]');
      if (!a) return;
      const hash = a.getAttribute('href');
      if (hash.length < 2) return;
      e.preventDefault();
      scrollToHash(hash);
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  useGSAP(() => {
    const mm = gsap.matchMedia();

    mm.add(
      { motion: '(prefers-reduced-motion: no-preference)', desktop: '(min-width: 1024px)' },
      ({ conditions }) => {
        if (!conditions.motion) return;

        // Hero entrance for the non-SplitText parts.
        gsap.fromTo('.hero-fade', { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: 'power3.out', stagger: 0.12, delay: 0.55, clearProps: 'transform' });
        gsap.fromTo('.hero__pill', { y: 12, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out', delay: 0.1, clearProps: 'transform' });
        gsap.fromTo('.device', { y: 60, opacity: 0 }, { y: 0, opacity: 1, duration: 1.3, ease: 'power3.out', stagger: 0.12, delay: 0.35 });
        gsap.fromTo('.hero__chip', { scale: 0.6, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.7, ease: 'back.out(1.8)', delay: 1.2, clearProps: 'transform' });

        // Gentle parallax on the hero devices.
        gsap.utils.toArray('[data-parallax]').forEach(el => {
          gsap.to(el, {
            yPercent: parseFloat(el.dataset.parallax) * 100, ease: 'none',
            scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true }
          });
        });

        // Generic reveals (hidden first, then revealed in batches).
        gsap.set('.reveal', { opacity: 0 });
        ScrollTrigger.batch('.reveal', {
          start: 'top 88%', once: true,
          onEnter: els => gsap.fromTo(els, { y: 36, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, ease: 'power3.out', stagger: 0.08, clearProps: 'transform' })
        });

        // Card grids rise in sequence.
        gsap.utils.toArray('[data-stagger]').forEach(grid => {
          gsap.fromTo(grid.children, { y: 50, opacity: 0 }, {
            y: 0, opacity: 1, duration: 0.9, ease: 'power3.out', stagger: 0.08, clearProps: 'transform',
            scrollTrigger: { trigger: grid, start: 'top 85%', once: true }
          });
        });

        // Intro statement: words brighten as you scroll through it.
        const statement = document.querySelector('.reveal-words');
        if (statement && !statement.dataset.split) {
          statement.dataset.split = '1';
          const walk = node => {
            [...node.childNodes].forEach(child => {
              if (child.nodeType === 3) {
                const frag = document.createDocumentFragment();
                child.textContent.split(/(\s+)/).forEach(part => {
                  if (!part) return;
                  if (/^\s+$/.test(part)) frag.append(part);
                  else { const s = document.createElement('span'); s.className = 'w'; s.textContent = part; frag.append(s); }
                });
                child.replaceWith(frag);
              } else walk(child);
            });
          };
          walk(statement);
        }
        gsap.fromTo('.reveal-words .w', { opacity: 0.16 }, {
          opacity: 1, stagger: 0.05, ease: 'none',
          scrollTrigger: { trigger: '.reveal-words', start: 'top 80%', end: 'bottom 45%', scrub: true }
        });

        // Process rail fills with scroll.
        const axis = conditions.desktop ? 'scaleX' : 'scaleY';
        gsap.fromTo('[data-process-fill]', { [axis]: 0 }, {
          [axis]: 1, ease: 'none',
          scrollTrigger: { trigger: '[data-process]', start: 'top 70%', end: 'bottom 60%', scrub: true }
        });

        // CTA panel grows into place.
        gsap.fromTo('[data-cta]', { scale: 0.94, borderRadius: 60, opacity: 0.4 }, {
          scale: 1, borderRadius: 32, opacity: 1, ease: 'power2.out',
          scrollTrigger: { trigger: '[data-cta]', start: 'top 95%', end: 'top 55%', scrub: true }
        });

        // Desktop only: pin the portfolio and scroll it sideways.
        if (conditions.desktop) {
          const track = document.querySelector('[data-work-track]');
          const distance = () => track.scrollWidth - window.innerWidth + 48;
          gsap.to(track, {
            x: () => -distance(), ease: 'none',
            scrollTrigger: {
              trigger: '[data-work]', start: 'top top', end: () => '+=' + distance(),
              pin: '[data-work-pin]', scrub: 1, invalidateOnRefresh: true, anticipatePin: 1
            }
          });
        }
      }
    );

    // Navbar: hide while scrolling down, show when scrolling up.
    const nav = document.querySelector('[data-nav]');
    ScrollTrigger.create({
      start: 80, end: 'max',
      onUpdate: self => {
        nav.classList.toggle('is-hidden', self.direction === 1 && self.scroll() > 400);
        nav.classList.toggle('is-solid', self.scroll() > 40);
      }
    });

    return () => mm.revert();
  }, { scope: root });

  return (
    <div ref={root}>
      <a className="skip" href="#karya">Lewati ke konten</a>
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <Intro />
        <Work />
        <Features />
        <Pricing />
        <Process />
        <Faq />
        <Cta />
      </main>
      <Footer />
    </div>
  );
}
