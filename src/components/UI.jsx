import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, ChevronRight, ImagePlus, Lock, Menu, Trash2, Upload, X } from "lucide-react";
import { navItems } from "../data/content.js";

export function cx(...classes) {
  return classes.filter(Boolean).join(" ");
}

export function readFileAsDataURL(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

export function normalizeImage(image) {
  if (!image) {
    return {
      src: "",
      fit: "cover",
      positionX: 50,
      positionY: 50,
      scale: 1,
      frame: "auto"
    };
  }

  if (typeof image === "string") {
    return {
      src: image,
      fit: "cover",
      positionX: 50,
      positionY: 50,
      scale: 1,
      frame: "auto"
    };
  }

  return {
    src: image.src || image.image || "",
    fit: image.fit || "cover",
    positionX: typeof image.positionX === "number" ? image.positionX : 50,
    positionY: typeof image.positionY === "number" ? image.positionY : 50,
    scale: typeof image.scale === "number" ? image.scale : 1,
    frame: image.frame || "auto"
  };
}

export function imageWithSrc(previousImage, src) {
  const base = normalizeImage(previousImage);
  return { ...base, src };
}

export function Button({ children, onClick, variant = "dark", className = "", type = "button" }) {
  return (
    <button type={type} onClick={onClick} className={cx("btn", `btn-${variant}`, className)}>
      {children}
      <ArrowUpRight size={15} />
    </button>
  );
}

export function SectionLabel({ children, dark = false }) {
  return (
    <div className="section-label">
      <span className={dark ? "line light" : "line"} />
      <span className={dark ? "muted light" : "muted"}>{children}</span>
    </div>
  );
}

export function Logo({ setPage, brand }) {
  const logo = brand?.logo || {
    mode: "text",
    mark: "B",
    text: "Belac",
    subtext: "Creative House",
    image: "",
    showSubtext: true
  };

  const mode = logo.mode || "text";
  const imageConfig = normalizeImage({
    src: logo.image || "",
    fit: logo.imageFit || "contain",
    positionX: typeof logo.imagePositionX === "number" ? logo.imagePositionX : 50,
    positionY: typeof logo.imagePositionY === "number" ? logo.imagePositionY : 50,
    scale: typeof logo.imageScale === "number" ? logo.imageScale : 1
  });

  const imgStyle = {
    objectFit: imageConfig.fit,
    objectPosition: `${imageConfig.positionX}% ${imageConfig.positionY}%`,
    transform: `scale(${imageConfig.scale})`,
    transformOrigin: `${imageConfig.positionX}% ${imageConfig.positionY}%`
  };

  return (
    <button onClick={() => setPage("home")} className={`logo logo-${mode}`}>
      {mode === "image" && imageConfig.src ? (
        <span className="logo-image-frame">
          <img src={imageConfig.src} alt={`${logo.text || "Brand"} logo`} style={imgStyle} />
        </span>
      ) : mode === "text" ? (
        <span className="logo-wordmark-only">{logo.text || "Belac"}</span>
      ) : (
        <span className="logo-mark">{logo.mark || "B"}</span>
      )}

      {mode !== "text" && (
        <span className="logo-copy">
          <small>{logo.text || "Belac"}</small>
          {logo.showSubtext !== false && <b>{logo.subtext || "Creative House"}</b>}
        </span>
      )}

      {mode === "text" && logo.showSubtext !== false && (
        <span className="logo-text-sub">{logo.subtext || "Creative House"}</span>
      )}
    </button>
  );
}

export function Header({ page, setPage, setAdminOpen, brand }) {
  const [open, setOpen] = useState(false);

  function go(target) {
    setPage(target);
    setOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <header className="site-header">
      <div className="nav-shell">
        <Logo setPage={go} brand={brand} />
        <nav className="desktop-nav">
          {navItems.map((item) => (
            <button key={item.page} onClick={() => go(item.page)} className={page === item.page ? "active" : ""}>
              {item.label}
            </button>
          ))}
        </nav>
        <div className="nav-actions">
          <button className="icon-btn" onClick={() => setAdminOpen(true)} title="Admin preview">
            <Lock size={15} />
          </button>
          <button className="inquire-btn" onClick={() => go("book")}>
            Inquire <ArrowUpRight size={15} />
          </button>
        </div>
        <button className="mobile-toggle" onClick={() => setOpen((v) => !v)}>
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div className="mobile-menu" initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }}>
            {navItems.map((item) => (
              <button key={item.page} onClick={() => go(item.page)} className={page === item.page ? "active" : ""}>
                {item.label} <ChevronRight size={16} />
              </button>
            ))}
            <button onClick={() => { setAdminOpen(true); setOpen(false); }}>
              Admin Preview <Lock size={16} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

export function UploadButton({ onUpload, label = "Upload image", compact = false }) {
  async function handleChange(event) {
    const file = event.target.files?.[0];
    if (!file) return;
    const dataUrl = await readFileAsDataURL(file);
    onUpload(dataUrl);
    event.target.value = "";
  }

  return (
    <label className={compact ? "upload-btn compact" : "upload-btn"}>
      <Upload size={compact ? 13 : 15} /> {label}
      <input type="file" accept="image/*" onChange={handleChange} />
    </label>
  );
}

export function EditableImage({
  image,
  alt,
  onUpload,
  onDelete,
  className = "",
  imageClassName = "",
  adminMode = false
}) {
  const config = normalizeImage(image);

  const imgStyle = {
    objectFit: config.fit,
    objectPosition: `${config.positionX}% ${config.positionY}%`,
    transform: `scale(${config.scale})`,
    transformOrigin: `${config.positionX}% ${config.positionY}%`
  };

  return (
    <div className={cx("editable-image", `frame-${config.frame}`, className)}>
      {config.src ? (
        <img src={config.src} alt={alt} className={imageClassName} style={imgStyle} />
      ) : (
        <div className="empty-image">
          <ImagePlus />
          <p>Image slot</p>
        </div>
      )}
      {adminMode && (
        <div className="image-admin-controls">
          <UploadButton compact label="Upload" onUpload={onUpload} />
          <button type="button" onClick={onDelete}>
            <Trash2 size={13} /> Delete
          </button>
        </div>
      )}
    </div>
  );
}

export function ImageControls({ image, onChange }) {
  const config = normalizeImage(image);

  function update(patch) {
    onChange({ ...config, ...patch });
  }

  function preset(name) {
    if (name === "portrait") {
      update({ frame: "portrait", fit: "cover", positionX: 50, positionY: 38, scale: 1 });
    } else if (name === "landscape") {
      update({ frame: "landscape", fit: "cover", positionX: 50, positionY: 50, scale: 1 });
    } else if (name === "fit") {
      update({ frame: "auto", fit: "contain", positionX: 50, positionY: 50, scale: 1 });
    } else {
      update({ frame: "auto", fit: "cover", positionX: 50, positionY: 50, scale: 1 });
    }
  }

  return (
    <div className="image-control-panel">
      <div className="preset-row">
        <button type="button" onClick={() => preset("fill")} className={config.fit === "cover" && config.frame === "auto" ? "active" : ""}>Fill</button>
        <button type="button" onClick={() => preset("fit")} className={config.fit === "contain" ? "active" : ""}>Fit</button>
        <button type="button" onClick={() => preset("portrait")} className={config.frame === "portrait" ? "active" : ""}>Portrait</button>
        <button type="button" onClick={() => preset("landscape")} className={config.frame === "landscape" ? "active" : ""}>Landscape</button>
      </div>

      <label>
        <span>Zoom / Size</span>
        <input type="range" min="0.6" max="2.2" step="0.05" value={config.scale} onChange={(e) => update({ scale: Number(e.target.value) })} />
      </label>

      <label>
        <span>Move Left / Right</span>
        <input type="range" min="0" max="100" step="1" value={config.positionX} onChange={(e) => update({ positionX: Number(e.target.value) })} />
      </label>

      <label>
        <span>Move Up / Down</span>
        <input type="range" min="0" max="100" step="1" value={config.positionY} onChange={(e) => update({ positionY: Number(e.target.value) })} />
      </label>
    </div>
  );
}

export function TiltCard({ children, className = "", dark = false, onClick }) {
  const Component = onClick ? motion.button : motion.div;
  return (
    <Component
      onClick={onClick}
      whileHover={{ y: -8, rotateX: 2, rotateY: -2, scale: 1.01 }}
      transition={{ type: "spring", stiffness: 260, damping: 20 }}
      className={cx("tilt-card", dark ? "dark" : "", className)}
      style={{ transformStyle: "preserve-3d", perspective: 1200 }}
    >
      {children}
    </Component>
  );
}

export function Footer({ setPage, brand }) {
  return (
    <footer className="footer">
      <div className="footer-grid">
        <div>
          <Logo setPage={setPage} brand={brand} />
          <p>A premium creative-house structure for portraits, weddings, studio experiences, and photography education.</p>
        </div>
        <div>
          <h4>Explore</h4>
          {navItems.map((item) => (
            <button key={item.page} onClick={() => setPage(item.page)}>{item.label}</button>
          ))}
        </div>
        <div>
          <h4>Contact</h4>
          <p>Abuja, Nigeria</p>
          <p>WhatsApp placeholder</p>
          <p>Email placeholder</p>
        </div>
      </div>
    </footer>
  );
}
