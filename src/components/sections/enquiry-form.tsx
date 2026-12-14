"use client";

import { useState, useSyncExternalStore, type SubmitEvent } from "react";
import { ArrowUpRight } from "lucide-react";
import { business } from "@/data/business";
import { enquiryServices } from "@/data/services";

const fields = [
  { name: "name", label: "Full name", autoComplete: "name", maxLength: 120, type: "text" },
  { name: "business", label: "Business name", autoComplete: "organization", maxLength: 120, type: "text" },
  { name: "email", label: "Email", autoComplete: "email", maxLength: 254, type: "email" },
  { name: "phone", label: "Phone number", autoComplete: "tel", maxLength: 28, type: "tel" },
] as const;

const subscribeToReadiness = () => () => {};
const getClientReadiness = () => true;
const getServerReadiness = () => false;

export function EnquiryForm() {
  const isInteractive = useSyncExternalStore(subscribeToReadiness, getClientReadiness, getServerReadiness);
  const [handoff, setHandoff] = useState("");

  function openWhatsApp(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const value = (name: string) => String(data.get(name) ?? "").trim();
    const budget = value("budget");
    const message = [
      "Hello Kriyavanta Technologies, I’d like to discuss a project.",
      "",
      ...fields.map(field => `${field.label}: ${value(field.name)}`),
      `Required service: ${value("service")}`,
      ...(budget ? [`Estimated budget: ${budget}`] : []),
      "",
      "Project description:",
      value("description"),
    ].join("\n");
    const whatsappUrl = `${business.whatsapp}?text=${encodeURIComponent(message)}`;

    setHandoff(whatsappUrl);
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  }

  return (
    <form className="enquiry-form" onSubmit={openWhatsApp} aria-labelledby="enquiry-title" aria-describedby="enquiry-help">
      <h2 id="enquiry-title">Project details</h2>
      <p id="enquiry-help">All fields are required except estimated budget.</p>
      <div className="form-fields">
        {fields.map(({ name, label, autoComplete, maxLength, type }) => (
          <label key={name} htmlFor={name}>{label}
            <input id={name} name={name} autoComplete={autoComplete} maxLength={maxLength} type={type} required
              pattern={type === "tel" ? String.raw`(?=(?:\D*\d){7,15}\D*$)[+0-9 .\(\)\-]+` : type === "text" ? String.raw`.*\S.*` : undefined}
              title={type === "tel" ? "Enter a phone number with 7 to 15 digits. You can include an international prefix." : undefined} />
          </label>
        ))}
        <label htmlFor="service">Required service
          <select id="service" name="service" defaultValue="" required>
            <option value="" disabled>Select a service</option>
            {enquiryServices.map(service => <option key={service}>{service}</option>)}
          </select>
        </label>
        <label htmlFor="budget">Estimated budget <span>(optional)</span><input id="budget" name="budget" maxLength={80} placeholder="e.g. ₹50,000" /></label>
        <label className="form-wide" htmlFor="description">Project description
          <textarea id="description" name="description" rows={5} maxLength={1500} required
            onChange={(event) => {
              const field = event.currentTarget;
              field.setCustomValidity(field.value && !field.value.trim() ? "Describe your project." : "");
            }} />
        </label>
      </div>
      <p id="whatsapp-help">WhatsApp opens in a new tab with a draft. Review it and send it there.</p>
      <button className="button" type="submit" disabled={!isInteractive} aria-describedby="whatsapp-help">Continue to WhatsApp <ArrowUpRight size={18} /></button>
      <noscript><p>Enable JavaScript to use the form, or contact me directly using the links on this page.</p></noscript>
      <div aria-live="polite">{handoff && <p><a className="text-link" href={handoff} target="_blank" rel="noreferrer">Open the WhatsApp draft <ArrowUpRight size={18} /></a></p>}</div>
    </form>
  );
}
