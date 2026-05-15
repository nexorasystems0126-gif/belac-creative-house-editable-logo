import React from "react";
import { EventsSection, FinalCTA, Hero, PhotoSplash, Services, Worlds } from "../components/Sections.jsx";

export default function HomePage({ content, setPage }) {
  const mixedPhotos = [
    ...content.collections.photography.slice(0, 2),
    ...content.collections.weddings.slice(0, 2),
    ...content.collections.studios.slice(0, 2),
    ...content.collections.academy.slice(0, 3)
  ];

  return (
    <main>
      <Hero content={content} setPage={setPage} />
      <Worlds content={content} setPage={setPage} />
      <PhotoSplash title="A visual preview of the Belac universe." photos={mixedPhotos} setPage={setPage} />
      <Services />
      <EventsSection content={content} setPage={setPage} />
      <FinalCTA setPage={setPage} />
    </main>
  );
}
