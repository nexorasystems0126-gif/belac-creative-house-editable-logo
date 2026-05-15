import React from "react";
import { EventsSection, FinalCTA, PhotoSplash, SubpageCards } from "../components/Sections.jsx";
import { Button, EditableImage, SectionLabel, TiltCard } from "../components/UI.jsx";

function buildHeroData(data, content) {
  const collectionPhotos = data.collection ? content.collections[data.collection] || [] : [];
  const collectionHeroImages = collectionPhotos.slice(0, 3).map((photo, index) => ({
    id: `${data.label || "hero"}-${index + 1}`,
    image: photo.image
  }));

  const heroImages = Array.isArray(data.heroImages) && data.heroImages.length > 0
    ? data.heroImages.slice(0, 3)
    : collectionHeroImages.length > 0
      ? collectionHeroImages
      : [{ id: "fallback-hero", image: data.image }];

  return {
    ...data,
    heroImages,
    heroStory: data.heroStory || data.copy || "A focused visual story built around this experience."
  };
}

function VisualHero({ data, setPage, parentPage }) {
  const heroImages = data.heroImages;
  const first = heroImages[0];
  const second = heroImages[1] || heroImages[0];
  const third = heroImages[2] || heroImages[1] || heroImages[0];

  return (
    <section className="visual-hero">
      <div className="container hero-grid">
        <div>
          <button onClick={() => setPage(parentPage)} className="back-btn">← Back</button>
          <SectionLabel>{data.label}</SectionLabel>
          <h1>{data.title}</h1>
          <p>{data.copy}</p>
          <Button onClick={() => setPage("book")}>{data.cta}</Button>
        </div>

        <div className="multi-hero-wrap">
          <TiltCard className="multi-hero-main">
            <EditableImage image={first.image} alt={`${data.label} hero image 1`} className="visual-img" imageClassName="zoom-img" />
            <div className="hero-img-shade" />
          </TiltCard>

          <TiltCard className="multi-hero-small top">
            <EditableImage image={second.image} alt={`${data.label} hero image 2`} className="visual-img" imageClassName="zoom-img" />
          </TiltCard>

          <TiltCard className="multi-hero-small bottom">
            <EditableImage image={third.image} alt={`${data.label} hero image 3`} className="visual-img" imageClassName="zoom-img" />
          </TiltCard>

          <div className="visual-overlay story-overlay">
            <span>{data.label}</span>
            <b>{data.heroStory}</b>
          </div>
        </div>
      </div>
    </section>
  );
}

function StorySection({ data, setPage }) {
  return (
    <section className="dark-section">
      <div className="container story-grid">
        <div>
          <SectionLabel dark>Experience Details</SectionLabel>
          <h2>The page should sell the experience, not just display images.</h2>
          <Button onClick={() => setPage("book")} variant="gold">Make an Inquiry</Button>
        </div>
        <div className="service-grid">
          {["Visual Direction", "Flexible Packages", "Guided Session"].map((item, index) => (
            <TiltCard key={item} dark className="service-card">
              <small>0{index + 1}</small>
              <h3>{item}</h3>
              <p>{data.label} can have its own pricing, details, FAQs, testimonials, and booking flow.</p>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ServicePage({ type, content, setPage }) {
  const page = buildHeroData(content.pages[type], content);
  return (
    <main>
      <VisualHero data={page} setPage={setPage} parentPage="home" />
      <PhotoSplash title={`${page.label} photo splash.`} label="Gallery Experience" photos={content.collections[page.collection] || []} setPage={setPage} />
      <SubpageCards content={content} pageKey={type} setPage={setPage} />
      <EventsSection content={content} setPage={setPage} />
      <FinalCTA setPage={setPage} />
    </main>
  );
}

export function SubPage({ type, content, setPage }) {
  const page = buildHeroData(content.subpages[type], content);
  return (
    <main>
      <VisualHero data={page} setPage={setPage} parentPage={page.parent} />
      <PhotoSplash title={`${page.label} collection.`} label="Dedicated Photo Splash" photos={content.collections[page.collection] || []} setPage={setPage} />
      <StorySection data={page} setPage={setPage} />
      <FinalCTA setPage={setPage} />
    </main>
  );
}
