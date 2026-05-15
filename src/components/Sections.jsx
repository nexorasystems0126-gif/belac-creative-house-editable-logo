import React from "react";
import { Camera, GraduationCap, Heart, LayoutDashboard } from "lucide-react";
import { Button, EditableImage, SectionLabel, TiltCard, cx } from "./UI.jsx";

export function Hero({ content, setPage }) {
  return (
    <section className="hero-section">
      <div className="glow gold" />
      <div className="glow wine" />
      <div className="container hero-grid">
        <div className="hero-copy">
          <div className="pill">{content.brand.eyebrow}</div>
          <h1>{content.brand.heroTitle}</h1>
          <p>{content.brand.heroCopy}</p>
          <div className="button-row">
            <Button onClick={() => setPage("book")}>Book a Session</Button>
            <Button onClick={() => setPage("weddings")} variant="light">Explore Weddings</Button>
            <Button onClick={() => setPage("studios")} variant="light">Reserve Studio</Button>
            <Button onClick={() => setPage("academy")} variant="gold">Join Academy</Button>
          </div>
        </div>
        <div className="hero-image-wrap">
          <EditableImage image={content.brand.heroImage} alt="Belac hero" className="hero-image" />
          <div className="floating-card">
            <span>Belac Experience</span>
            <b>Portraits, weddings, studio sessions, and academy programs in one elegant house.</b>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Worlds({ content, setPage }) {
  const worldItems = [
    { id: "photography", icon: Camera },
    { id: "weddings", icon: Heart },
    { id: "studios", icon: LayoutDashboard },
    { id: "academy", icon: GraduationCap }
  ];

  return (
    <section className="dark-section">
      <div className="container">
        <SectionLabel dark>Four Belac Worlds</SectionLabel>
        <div className="split-heading">
          <h2>Each service has its own page, gallery, and visual identity.</h2>
          <p>This keeps the site premium instead of dumping everything into one crowded page.</p>
        </div>
        <div className="world-grid">
          {worldItems.map(({ id, icon: Icon }) => {
            const page = content.pages[id];
            return (
              <TiltCard key={id} onClick={() => setPage(id)} dark className="world-card">
                <EditableImage image={page.image} alt={page.label} className="card-bg" imageClassName="fade-img" />
                <div className="shade" />
                <div className="world-card-content">
                  <div className="world-top">
                    <span>{page.label}</span>
                    <i><Icon size={18} /></i>
                  </div>
                  <div>
                    <h3>{page.label}</h3>
                    <p>{page.copy}</p>
                    <b>Explore page →</b>
                  </div>
                </div>
              </TiltCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function PhotoSplash({ title, label = "Photo Splash", photos = [], dark = false, setPage, ctaPage = "book" }) {
  const visible = photos.slice(0, 9);

  return (
    <section className={dark ? "photo-section dark-section" : "photo-section"}>
      <div className="container">
        <div className="photo-heading">
          <div>
            <SectionLabel dark={dark}>{label}</SectionLabel>
            <h2>{title}</h2>
          </div>
          {setPage && <Button onClick={() => setPage(ctaPage)} variant={dark ? "gold" : "wine"}>Start Inquiry</Button>}
        </div>

        <div className="photo-splash-grid">
          {visible.map((photo, index) => (
            <TiltCard key={photo.id} dark={dark} className={cx("splash-card", `splash-${index}`)}>
              <EditableImage image={photo.image} alt={photo.title} className="splash-img" imageClassName="zoom-img" />
              <div className="splash-gradient" />
              <div className="splash-title">{photo.title}</div>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
}

export function SubpageCards({ content, pageKey, setPage }) {
  const page = content.pages[pageKey];
  const children = page.children.map((childKey) => ({ key: childKey, ...content.subpages[childKey] }));

  return (
    <section className="section white">
      <div className="container">
        <SectionLabel>Explore Deeper</SectionLabel>
        <h2 className="section-title">Specialized pages under {page.label}.</h2>
        <div className="subpage-grid">
          {children.map((child) => (
            <TiltCard key={child.key} onClick={() => setPage(child.key)} className="subpage-card">
              <EditableImage image={child.image} alt={child.label} className="card-bg" imageClassName="zoom-img" />
              <div className="shade" />
              <div className="subpage-content">
                <span>{child.label}</span>
                <h3>{child.title}</h3>
                <b>Open gallery →</b>
              </div>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Services() {
  const items = [
    ["For Individuals", "Portraits, birthdays, beauty, lifestyle, and personal branding."],
    ["For Couples", "Pre-weddings, traditional weddings, white weddings, and engagements."],
    ["For Creators & Brands", "Studio rental, campaign shoots, video production, and podcasts."],
    ["For Students", "Photography classes, mentorship, lighting classes, and workshops."]
  ];

  return (
    <section className="section white">
      <div className="container">
        <SectionLabel>Signature Services</SectionLabel>
        <h2 className="section-title">Grouped by buyer intent so every visitor knows where to go.</h2>
        <div className="service-grid">
          {items.map(([title, copy], index) => (
            <TiltCard key={title} className="service-card">
              <small>0{index + 1}</small>
              <h3>{title}</h3>
              <p>{copy}</p>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
}

export function EventsSection({ content, setPage }) {
  return (
    <section className="dark-section">
      <div className="container">
        <div className="photo-heading">
          <div>
            <SectionLabel dark>Events & Updates</SectionLabel>
            <h2>Classes, studio days, stories, and creative updates.</h2>
          </div>
          <Button onClick={() => setPage("book")} variant="gold">Make a Request</Button>
        </div>
        <div className="event-grid">
          {content.events.map((event) => (
            <TiltCard key={event.id} dark className="event-card">
              <EditableImage image={event.image} alt={event.title} className="event-img" />
              <div className="event-body">
                <div className="event-tags">
                  <span>{event.type}</span>
                  <span>{event.date}</span>
                </div>
                <h3>{event.title}</h3>
                <p>{event.description}</p>
              </div>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FinalCTA({ setPage }) {
  return (
    <section className="final-cta">
      <div className="container center">
        <SectionLabel>Start Here</SectionLabel>
        <h2>Ready to create with Belac?</h2>
        <p>Choose your experience and let the right Belac team guide you.</p>
        <div className="button-row center-row">
          <Button onClick={() => setPage("book")}>Book a Photoshoot</Button>
          <Button onClick={() => setPage("weddings")} variant="light">Wedding Inquiry</Button>
          <Button onClick={() => setPage("studios")} variant="light">Reserve Studio</Button>
          <Button onClick={() => setPage("academy")} variant="gold">Join Academy</Button>
        </div>
      </div>
    </section>
  );
}
