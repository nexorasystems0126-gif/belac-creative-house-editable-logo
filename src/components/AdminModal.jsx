import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus, RotateCcw, Save, Trash2 } from "lucide-react";
import { starterContent } from "../data/content.js";
import { EditableImage, ImageControls, UploadButton, imageWithSrc, cx } from "./UI.jsx";

function updateAtPath(setContent, path, value) {
  setContent((current) => {
    const clone = structuredClone(current);
    let node = clone;
    for (let i = 0; i < path.length - 1; i += 1) node = node[path[i]];
    node[path[path.length - 1]] = value;
    return clone;
  });
}

function getHeroImages(item) {
  if (Array.isArray(item.heroImages) && item.heroImages.length > 0) return item.heroImages.slice(0, 3);
  return [{ id: Date.now(), image: item.image || "" }];
}

function EditorCard({ title, children }) {
  return (
    <div className="editor-card">
      <h3>{title}</h3>
      <div className="editor-fields">{children}</div>
    </div>
  );
}

function TextInput({ label, value, onChange }) {
  return (
    <label className="editor-input">
      <span>{label}</span>
      <input value={value || ""} onChange={(e) => onChange(e.target.value)} />
    </label>
  );
}

function TextareaInput({ label, value, onChange }) {
  return (
    <label className="editor-input">
      <span>{label}</span>
      <textarea value={value || ""} onChange={(e) => onChange(e.target.value)} rows={4} />
    </label>
  );
}

function ImageEditor({ label, image, onUpload, onDelete, onChange }) {
  function handleUpload(src) {
    onUpload(imageWithSrc(image, src));
  }

  return (
    <div className="image-editor-block">
      <p className="editor-label">{label}</p>
      <EditableImage image={image} alt={label} adminMode onUpload={handleUpload} onDelete={onDelete} className="editor-image" />
      {onChange && <ImageControls image={image} onChange={onChange} />}
    </div>
  );
}

function HeroImagesEditor({ item, path, setContent }) {
  const images = getHeroImages(item);

  function setHeroImages(nextImages) {
    updateAtPath(setContent, [...path, "heroImages"], nextImages.slice(0, 3));
  }

  function uploadAt(index, img) {
    setHeroImages(images.map((hero, i) => (i === index ? { ...hero, image: img } : hero)));
  }

  function deleteAt(index) {
    const next = images.filter((_, i) => i !== index);
    setHeroImages(next.length ? next : [{ id: Date.now(), image: "" }]);
  }

  function addHeroImage() {
    if (images.length >= 3) return;
    setHeroImages([...images, { id: Date.now(), image: "" }]);
  }

  return (
    <div className="hero-admin-block">
      <div className="collection-bar compact-bar">
        <p className="editor-label">Hero Images — max 3</p>
        <button type="button" onClick={addHeroImage} className="dark" disabled={images.length >= 3}>
          <Plus size={14} /> Add Hero Image
        </button>
      </div>
      <div className="hero-admin-grid">
        {images.map((hero, index) => (
          <ImageEditor
            key={hero.id || index}
            label={`Hero Image ${index + 1}`}
            image={hero.image}
            onUpload={(img) => uploadAt(index, img)}
            onDelete={() => deleteAt(index)}
          />
        ))}
      </div>
    </div>
  );
}

function PageEditor({ itemKey, item, type, setContent }) {
  const path = [type, itemKey];

  return (
    <EditorCard title={item.label}>
      <TextInput label="Label" value={item.label} onChange={(v) => updateAtPath(setContent, [...path, "label"], v)} />
      <TextareaInput label="Title" value={item.title} onChange={(v) => updateAtPath(setContent, [...path, "title"], v)} />
      <TextareaInput label="Copy" value={item.copy} onChange={(v) => updateAtPath(setContent, [...path, "copy"], v)} />
      <TextareaInput label="Hero Story Text" value={item.heroStory || item.copy || ""} onChange={(v) => updateAtPath(setContent, [...path, "heroStory"], v)} />
      <TextInput label="CTA" value={item.cta} onChange={(v) => updateAtPath(setContent, [...path, "cta"], v)} />
      <HeroImagesEditor item={item} path={path} setContent={setContent} />
      <ImageEditor
        label="Fallback / Card Image"
        image={item.image}
        onUpload={(img) => updateAtPath(setContent, [...path, "image"], img)}
        onDelete={() => updateAtPath(setContent, [...path, "image"], "")}
        onChange={(img) => updateAtPath(setContent, [...path, "image"], img)}
      />
    </EditorCard>
  );
}


function LogoEditor({ content, setContent }) {
  const logo = content.brand.logo || {
    mode: "text",
    mark: "B",
    text: "Belac",
    subtext: "Creative House",
    image: "",
    imageFit: "contain",
    imageScale: 1,
    imagePositionX: 50,
    imagePositionY: 50,
    showSubtext: true
  };

  function updateLogo(patch) {
    updateAtPath(setContent, ["brand", "logo"], { ...logo, ...patch });
  }

  function uploadLogo(src) {
    updateLogo({ image: src, mode: "image" });
  }

  return (
    <EditorCard title="Logo System">
      <div className="logo-preview-panel">
        <p className="editor-label">Live Logo Preview</p>
        <div className="logo-preview-stage">
          <div className={`admin-logo-preview logo-${logo.mode || "text"}`}>
            {logo.mode === "image" && logo.image ? (
              <span className="admin-logo-image-frame">
                <img
                  src={logo.image}
                  alt="Logo preview"
                  style={{
                    objectFit: logo.imageFit || "contain",
                    objectPosition: `${logo.imagePositionX || 50}% ${logo.imagePositionY || 50}%`,
                    transform: `scale(${logo.imageScale || 1})`,
                    transformOrigin: `${logo.imagePositionX || 50}% ${logo.imagePositionY || 50}%`
                  }}
                />
              </span>
            ) : logo.mode === "text" ? (
              <span className="admin-logo-wordmark">{logo.text || "Belac"}</span>
            ) : (
              <span className="admin-logo-mark">{logo.mark || "B"}</span>
            )}

            {logo.mode !== "text" && (
              <span>
                <small>{logo.text || "Belac"}</small>
                {logo.showSubtext !== false && <b>{logo.subtext || "Creative House"}</b>}
              </span>
            )}

            {logo.mode === "text" && logo.showSubtext !== false && (
              <em>{logo.subtext || "Creative House"}</em>
            )}
          </div>
        </div>
      </div>

      <div className="logo-mode-grid">
        {["text", "icon", "image"].map((mode) => (
          <button
            key={mode}
            type="button"
            onClick={() => updateLogo({ mode })}
            className={logo.mode === mode ? "active" : ""}
          >
            {mode === "text" ? "Text Logo" : mode === "icon" ? "Icon + Text" : "Image Logo"}
          </button>
        ))}
      </div>

      <TextInput label="Logo Text / Brand Name" value={logo.text || ""} onChange={(v) => updateLogo({ text: v })} />
      <TextInput label="Subtext / Tagline" value={logo.subtext || ""} onChange={(v) => updateLogo({ subtext: v })} />
      <TextInput label="Icon Mark / Initials" value={logo.mark || ""} onChange={(v) => updateLogo({ mark: v.slice(0, 4) })} />

      <label className="logo-check">
        <input
          type="checkbox"
          checked={logo.showSubtext !== false}
          onChange={(e) => updateLogo({ showSubtext: e.target.checked })}
        />
        Show subtext beside/under logo
      </label>

      <div className="logo-upload-row">
        <UploadButton label="Upload Logo Image" onUpload={uploadLogo} />
        {logo.image && (
          <button type="button" onClick={() => updateLogo({ image: "" })}>
            <Trash2 size={14} /> Remove Logo Image
          </button>
        )}
      </div>

      {logo.image && (
        <div className="image-control-panel">
          <div className="preset-row">
            <button type="button" onClick={() => updateLogo({ imageFit: "contain", imageScale: 1 })} className={logo.imageFit === "contain" ? "active" : ""}>Fit</button>
            <button type="button" onClick={() => updateLogo({ imageFit: "cover", imageScale: 1 })} className={logo.imageFit === "cover" ? "active" : ""}>Fill</button>
          </div>
          <label>
            <span>Logo Size</span>
            <input type="range" min="0.5" max="2.2" step="0.05" value={logo.imageScale || 1} onChange={(e) => updateLogo({ imageScale: Number(e.target.value) })} />
          </label>
          <label>
            <span>Move Left / Right</span>
            <input type="range" min="0" max="100" step="1" value={logo.imagePositionX || 50} onChange={(e) => updateLogo({ imagePositionX: Number(e.target.value) })} />
          </label>
          <label>
            <span>Move Up / Down</span>
            <input type="range" min="0" max="100" step="1" value={logo.imagePositionY || 50} onChange={(e) => updateLogo({ imagePositionY: Number(e.target.value) })} />
          </label>
        </div>
      )}
    </EditorCard>
  );
}


export default function AdminModal({ open, onClose, content, setContent }) {
  const [tab, setTab] = useState("brand");
  const [collectionKey, setCollectionKey] = useState("weddings");
  const tabs = ["brand", "main pages", "subpages", "photo splash", "events"];

  function resetDemo() {
    setContent(starterContent);
    localStorage.removeItem("belac-creative-house-content-v4");
  }

  function addPhoto() {
    setContent((c) => ({
      ...c,
      collections: {
        ...c.collections,
        [collectionKey]: [...(c.collections[collectionKey] || []), { id: Date.now(), title: "New Photo", image: "" }]
      }
    }));
  }

  function addEvent() {
    setContent((c) => ({
      ...c,
      events: [...c.events, { id: Date.now(), title: "New Event", date: "Date", type: "Update", description: "Event description", image: "" }]
    }));
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div className="admin-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <motion.div className="admin-modal" initial={{ opacity: 0, y: 24, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 24, scale: 0.98 }}>
            <div className="admin-head">
              <div>
                <small>Admin Preview</small>
                <h2>Manage hero stories, hero image sets, page text, photo splash, and events</h2>
              </div>
              <div className="admin-actions">
                <button onClick={resetDemo}><RotateCcw size={14} /> Reset</button>
                <button onClick={onClose} className="dark"><Save size={14} /> Done</button>
              </div>
            </div>

            <div className="admin-layout">
              <aside>
                {tabs.map((item) => (
                  <button key={item} onClick={() => setTab(item)} className={cx(tab === item ? "active" : "")}>{item}</button>
                ))}
              </aside>

              <section className="admin-body">
                {tab === "brand" && (
                  <div className="editor-grid">
                    <LogoEditor content={content} setContent={setContent} />
                    <EditorCard title="Homepage">
                    <TextInput label="Eyebrow" value={content.brand.eyebrow} onChange={(v) => updateAtPath(setContent, ["brand", "eyebrow"], v)} />
                    <TextareaInput label="Hero Title" value={content.brand.heroTitle} onChange={(v) => updateAtPath(setContent, ["brand", "heroTitle"], v)} />
                    <TextareaInput label="Hero Copy" value={content.brand.heroCopy} onChange={(v) => updateAtPath(setContent, ["brand", "heroCopy"], v)} />
                    <ImageEditor label="Hero Image" image={content.brand.heroImage} onUpload={(img) => updateAtPath(setContent, ["brand", "heroImage"], img)} onDelete={() => updateAtPath(setContent, ["brand", "heroImage"], "")} onChange={(img) => updateAtPath(setContent, ["brand", "heroImage"], img)} />
                    </EditorCard>
                  </div>
                )}

                {tab === "main pages" && (
                  <div className="editor-grid">
                    {Object.entries(content.pages).map(([key, page]) => (
                      <PageEditor key={key} itemKey={key} item={page} type="pages" setContent={setContent} />
                    ))}
                  </div>
                )}

                {tab === "subpages" && (
                  <div className="editor-grid">
                    {Object.entries(content.subpages).map(([key, page]) => (
                      <PageEditor key={key} itemKey={key} item={page} type="subpages" setContent={setContent} />
                    ))}
                  </div>
                )}

                {tab === "photo splash" && (
                  <>
                    <div className="collection-bar">
                      <select value={collectionKey} onChange={(e) => setCollectionKey(e.target.value)}>
                        {Object.keys(content.collections).map((key) => <option key={key}>{key}</option>)}
                      </select>
                      <button onClick={addPhoto} className="dark"><Plus size={14} /> Add Photo</button>
                    </div>
                    <div className="editor-grid">
                      {(content.collections[collectionKey] || []).map((photo, index) => (
                        <EditorCard key={photo.id} title={photo.title}>
                          <TextInput label="Photo Title" value={photo.title} onChange={(v) => updateAtPath(setContent, ["collections", collectionKey, index, "title"], v)} />
                          <ImageEditor label="Photo" image={photo.image} onUpload={(img) => updateAtPath(setContent, ["collections", collectionKey, index, "image"], img)} onDelete={() => updateAtPath(setContent, ["collections", collectionKey, index, "image"], "")} onChange={(img) => updateAtPath(setContent, ["collections", collectionKey, index, "image"], img)} />
                          <button onClick={() => setContent((c) => ({ ...c, collections: { ...c.collections, [collectionKey]: c.collections[collectionKey].filter((p) => p.id !== photo.id) } }))}>
                            <Trash2 size={14} /> Remove Photo
                          </button>
                        </EditorCard>
                      ))}
                    </div>
                  </>
                )}

                {tab === "events" && (
                  <>
                    <div className="collection-bar"><button onClick={addEvent} className="dark"><Plus size={14} /> Add Event</button></div>
                    <div className="editor-grid">
                      {content.events.map((event, index) => (
                        <EditorCard key={event.id} title={event.title}>
                          <TextInput label="Title" value={event.title} onChange={(v) => updateAtPath(setContent, ["events", index, "title"], v)} />
                          <TextInput label="Date" value={event.date} onChange={(v) => updateAtPath(setContent, ["events", index, "date"], v)} />
                          <TextInput label="Type" value={event.type} onChange={(v) => updateAtPath(setContent, ["events", index, "type"], v)} />
                          <TextareaInput label="Description" value={event.description} onChange={(v) => updateAtPath(setContent, ["events", index, "description"], v)} />
                          <ImageEditor label="Image" image={event.image} onUpload={(img) => updateAtPath(setContent, ["events", index, "image"], img)} onDelete={() => updateAtPath(setContent, ["events", index, "image"], "")} onChange={(img) => updateAtPath(setContent, ["events", index, "image"], img)} />
                          <button onClick={() => setContent((c) => ({ ...c, events: c.events.filter((e) => e.id !== event.id) }))}>
                            <Trash2 size={14} /> Remove Event
                          </button>
                        </EditorCard>
                      ))}
                    </div>
                  </>
                )}
              </section>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
