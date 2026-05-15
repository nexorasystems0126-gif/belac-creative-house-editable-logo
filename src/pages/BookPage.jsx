import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, ChevronRight, MessageCircle } from "lucide-react";
import { budgetRanges, inquiryTypes } from "../data/content.js";
import { Button, SectionLabel, cx } from "../components/UI.jsx";

function Field({ label, placeholder, value, onChange }) {
  return (
    <label className="field">
      <span>{label}</span>
      <input value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} />
    </label>
  );
}

function SelectField({ label, value, onChange, options }) {
  return (
    <label className="field">
      <span>{label}</span>
      <select value={value} onChange={(e) => onChange(e.target.value)}>
        {options.map((option) => <option key={option}>{option}</option>)}
      </select>
    </label>
  );
}

export default function BookPage() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    inquiryType: inquiryTypes[0],
    preferredDate: "",
    budget: budgetRanges[0],
    message: ""
  });
  const [sent, setSent] = useState(false);

  function updateField(field, value) {
    setForm((current) => ({ ...current, [field]: value }));
    setSent(false);
  }

  function submitForm(event) {
    event.preventDefault();
    setSent(true);
  }

  function openWhatsApp() {
    const message = encodeURIComponent(
      `Hello Belac, I want to make an inquiry.\n\nType: ${form.inquiryType}\nName: ${form.name}\nPreferred date: ${form.preferredDate}\nBudget: ${form.budget}\nMessage: ${form.message}`
    );
    window.open(`https://wa.me/?text=${message}`, "_blank", "noopener,noreferrer");
  }

  return (
    <main className="book-page">
      <div className="container book-grid">
        <div>
          <SectionLabel>Book Belac</SectionLabel>
          <h1>Choose your experience.</h1>
          <p>Select the inquiry type that matches what you need. The form updates with your choice.</p>
          <div className="inquiry-list">
            {inquiryTypes.map((type) => (
              <button key={type} type="button" onClick={() => updateField("inquiryType", type)} className={cx(form.inquiryType === type ? "selected" : "")}>
                <span>{type}</span>
                <ChevronRight size={17} />
              </button>
            ))}
          </div>
        </div>

        <form onSubmit={submitForm} className="booking-form">
          <span className="form-label">Inquiry Form</span>
          <h2>Tell us what you need.</h2>
          <div className="form-grid">
            <Field label="Full name" value={form.name} onChange={(value) => updateField("name", value)} placeholder="Your name" />
            <Field label="Phone / WhatsApp" value={form.phone} onChange={(value) => updateField("phone", value)} placeholder="+234..." />
            <Field label="Email" value={form.email} onChange={(value) => updateField("email", value)} placeholder="you@example.com" />
            <SelectField label="Inquiry type" value={form.inquiryType} onChange={(value) => updateField("inquiryType", value)} options={inquiryTypes} />
            <Field label="Preferred date" value={form.preferredDate} onChange={(value) => updateField("preferredDate", value)} placeholder="Date or range" />
            <SelectField label="Budget range" value={form.budget} onChange={(value) => updateField("budget", value)} options={budgetRanges} />
          </div>
          <label className="field full">
            <span>Message</span>
            <textarea rows={6} value={form.message} onChange={(e) => updateField("message", e.target.value)} placeholder="Describe the shoot, wedding, studio booking, class interest, or project." />
          </label>
          <div className="button-row">
            <Button type="submit">Submit Inquiry</Button>
            <Button onClick={openWhatsApp} variant="light"><MessageCircle size={15} /> WhatsApp Instead</Button>
          </div>
          <AnimatePresence>
            {sent && (
              <motion.div className="success" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 8 }}>
                <CheckCircle2 size={18} /> Inquiry captured in this demo. In production, this will send to email/CRM/database.
              </motion.div>
            )}
          </AnimatePresence>
        </form>
      </div>
    </main>
  );
}
