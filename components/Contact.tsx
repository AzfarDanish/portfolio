"use client";

import { useState, useRef } from "react";
import { profile } from "@/lib/data";

type Status = "idle" | "loading" | "success" | "error";

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
  website: string;
}

const INITIAL: FormState = { name: "", email: "", subject: "", message: "", website: "" };
const MAX_MESSAGE = 5000;

export default function Contact() {
  const [form, setForm] = useState<FormState>(INITIAL);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [serverMsg, setServerMsg] = useState("");
  const formRef = useRef<HTMLFormElement>(null);

  const waNumber = profile.links.whatsapp.startsWith("0")
    ? "60" + profile.links.whatsapp.slice(1)
    : profile.links.whatsapp;
  const waLink = `https://wa.me/${waNumber}`;
  const emailPlain = profile.links.email.replace("mailto:", "");

  function validate(): boolean {
    const next: typeof errors = {};
    if (!form.name.trim() || form.name.trim().length < 2) next.name = "Name must be at least 2 characters.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = "Enter a valid email address.";
    if (!form.subject.trim() || form.subject.trim().length < 3) next.subject = "Subject must be at least 3 characters.";
    if (!form.message.trim() || form.message.trim().length < 10) next.message = "Message must be at least 10 characters.";
    if (form.message.length > MAX_MESSAGE) next.message = `Message must be under ${MAX_MESSAGE} characters.`;
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    const { name, value } = e.target;
    setForm((p) => ({ ...p, [name]: value }));
    if (errors[name as keyof FormState]) setErrors((p) => ({ ...p, [name]: undefined }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    setStatus("loading");
    setServerMsg("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const json = await res.json();
      if (res.ok) {
        setStatus("success");
        setForm(INITIAL);
        setErrors({});
      } else {
        setStatus("error");
        setServerMsg(json.message ?? "Something went wrong. Please try again.");
      }
    } catch {
      setStatus("error");
      setServerMsg("Network error. Please try again.");
    }
  }

  const charsLeft = MAX_MESSAGE - form.message.length;

  return (
    <section id="contact" className="bg-[#161616] text-paper px-6 md:px-10 lg:px-16 py-20 md:py-28 lg:py-32">
      <div className="mx-auto max-w-[1600px]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
          <div className="lg:col-span-5 scroll-reveal">
            <p className="text-[0.6875rem] tracking-[0.22em] uppercase text-[#A0A0A0] mb-6 flex items-center gap-4">
              <span className="inline-block h-[1px] w-8 bg-lime shrink-0" />
              Contact
            </p>
            <h2 className="font-display text-[clamp(3rem,7vw,6.5rem)] leading-[0.9] tracking-[-0.01em] uppercase">
              Get in
              <br />
              <span className="text-lime">touch</span>
            </h2>
            <p className="mt-8 text-[0.9375rem] md:text-[1rem] leading-[1.85] text-[#BEBEBA] max-w-md">
              Have an idea, a question, or just want to say hello? My inbox is open.
            </p>

            <div className="mt-12 space-y-0 border-t border-[#2E2E2E]">
              <a
                href={profile.links.email}
                className="group flex items-baseline justify-between gap-6 border-b border-[#2E2E2E] py-5"
              >
                <span className="text-[0.6875rem] tracking-[0.16em] uppercase text-[#888]">Email</span>
                <span className="text-sm md:text-[0.9375rem] text-paper group-hover:text-lime transition-colors duration-200 break-all text-right">
                  {emailPlain}
                </span>
              </a>
              <a
                href={waLink}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-baseline justify-between gap-6 border-b border-[#2E2E2E] py-5"
              >
                <span className="text-[0.6875rem] tracking-[0.16em] uppercase text-[#888]">WhatsApp</span>
                <span className="text-sm md:text-[0.9375rem] text-paper group-hover:text-lime transition-colors duration-200">
                  {profile.links.whatsapp}
                </span>
              </a>
              <a
                href={profile.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-baseline justify-between gap-6 border-b border-[#2E2E2E] py-5"
              >
                <span className="text-[0.6875rem] tracking-[0.16em] uppercase text-[#888]">GitHub</span>
                <span className="text-sm md:text-[0.9375rem] text-paper group-hover:text-lime transition-colors duration-200">
                  AzfarDanish
                </span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 lg:col-start-7 scroll-reveal">
            {status === "success" ? (
              <div className="border border-[#2E2E2E] p-8 md:p-10 min-h-[320px] flex flex-col justify-center">
                <p className="font-display text-[2rem] md:text-[2.8rem] uppercase leading-none text-lime">
                  Got your message
                </p>
                <p className="mt-5 text-[0.9375rem] leading-[1.8] text-[#BEBEBA] max-w-sm">
                  Thanks for reaching out. I&apos;ll get back to you soon.
                </p>
                <button
                  type="button"
                  onClick={() => setStatus("idle")}
                  className="mt-8 self-start text-[0.6875rem] tracking-[0.18em] uppercase text-[#A0A0A0] hover:text-paper transition-colors border-b border-[#555] pb-1"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form ref={formRef} onSubmit={handleSubmit} noValidate className="space-y-6">
                <input
                  type="text"
                  name="website"
                  value={form.website}
                  onChange={handleChange}
                  tabIndex={-1}
                  aria-hidden="true"
                  autoComplete="off"
                  className="hidden"
                />

                <div>
                  <label htmlFor="name" className="field-label">Name</label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    placeholder="Your name"
                    value={form.name}
                    onChange={handleChange}
                    disabled={status === "loading"}
                    className="field-input"
                  />
                  {errors.name && <p className="mt-2 text-xs text-[#FF7A6A]">{errors.name}</p>}
                </div>

                <div>
                  <label htmlFor="email" className="field-label">Email</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={handleChange}
                    disabled={status === "loading"}
                    className="field-input"
                  />
                  {errors.email && <p className="mt-2 text-xs text-[#FF7A6A]">{errors.email}</p>}
                </div>

                <div>
                  <label htmlFor="subject" className="field-label">Subject</label>
                  <input
                    id="subject"
                    name="subject"
                    type="text"
                    placeholder="What's this about?"
                    value={form.subject}
                    onChange={handleChange}
                    disabled={status === "loading"}
                    className="field-input"
                  />
                  {errors.subject && <p className="mt-2 text-xs text-[#FF7A6A]">{errors.subject}</p>}
                </div>

                <div>
                  <div className="flex items-baseline justify-between gap-4">
                    <label htmlFor="message" className="field-label">Message</label>
                    <span className={`text-[0.6875rem] tracking-[0.08em] ${charsLeft < 200 ? "text-[#FF7A6A]" : "text-[#777]"}`}>
                      {charsLeft}
                    </span>
                  </div>
                  <textarea
                    id="message"
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    disabled={status === "loading"}
                    rows={5}
                    placeholder="What's on your mind?"
                    className="field-input resize-none"
                  />
                  {errors.message && <p className="mt-2 text-xs text-[#FF7A6A]">{errors.message}</p>}
                </div>

                {status === "error" && serverMsg && (
                  <p className="text-sm text-[#FF7A6A] border border-[#5A2A2A] bg-[#2A1515] px-4 py-3">
                    {serverMsg}
                  </p>
                )}

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={status === "loading"}
                    className="inline-flex items-center justify-center bg-lime text-ink px-8 py-4 text-[0.75rem] font-semibold tracking-[0.18em] uppercase hover:bg-[#d7ff5a] transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {status === "loading" ? "Sending..." : "Send message"}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
