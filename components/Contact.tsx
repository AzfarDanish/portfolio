"use client";

import { useState, useRef } from "react";
import { profile } from "@/lib/data";
import Reveal from "./Reveal";

type Status = "idle" | "loading" | "success" | "error";
interface FormState { name: string; email: string; subject: string; message: string; website: string; }
const INITIAL: FormState = { name: "", email: "", subject: "", message: "", website: "" };
const MAX_MESSAGE = 5000;

export default function Contact() {
  const [form, setForm] = useState<FormState>(INITIAL);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [serverMsg, setServerMsg] = useState("");
  const formRef = useRef<HTMLFormElement>(null);
  const waLink = `https://wa.me/${profile.links.whatsapp.startsWith("0") ? "60" + profile.links.whatsapp.slice(1) : profile.links.whatsapp}`;

  function validate(): boolean {
    const next: typeof errors = {};
    if (!form.name.trim() || form.name.trim().length < 2) next.name = "Name must be at least 2 characters.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = "Enter a valid email.";
    if (!form.subject.trim() || form.subject.trim().length < 3) next.subject = "Subject must be at least 3 characters.";
    if (!form.message.trim() || form.message.trim().length < 10) next.message = "Message must be at least 10 characters.";
    if (form.message.length > MAX_MESSAGE) next.message = `Max ${MAX_MESSAGE} characters.`;
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    const { name, value } = e.target;
    setForm(p => ({ ...p, [name]: value }));
    if (errors[name as keyof FormState]) setErrors(p => ({ ...p, [name]: undefined }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    setStatus("loading");
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
      const json = await res.json();
      if (res.ok) { setStatus("success"); setForm(INITIAL); setErrors({}); }
      else { setStatus("error"); setServerMsg(json.message ?? "Something went wrong."); }
    } catch { setStatus("error"); setServerMsg("Network error."); }
  }

  const charsLeft = MAX_MESSAGE - form.message.length;

  return (
    <section id="contact" className="py-24 md:py-32 px-6 md:px-12 lg:px-16 bg-navy text-white">
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <h2 className="text-3xl md:text-5xl font-bold leading-tight mb-3">
            Let&apos;s build something.
          </h2>
          <p className="text-sm text-white/60 mb-14 max-w-md">
            Fill in the form or reach out directly. I reply within 24 hours.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
          <Reveal variant="left">
            <div className="space-y-6">
              <p className="text-sm text-white/70 leading-relaxed">
                Have a project, need a website, or just want to ask a question? 
                I don&apos;t bite, and I don&apos;t upsell.
              </p>
              <div className="space-y-5">
                <div>
                  <p className="text-[0.625rem] text-blue-300 font-bold tracking-widest uppercase mb-1">Response time</p>
                  <p className="text-sm text-white/80">Usually within 24 hours</p>
                </div>
                <div>
                  <p className="text-[0.625rem] text-blue-300 font-bold tracking-widest uppercase mb-1">Open to</p>
                  <p className="text-sm text-white/80">Freelance, collaborations, web projects</p>
                </div>
                <div>
                  <p className="text-[0.625rem] text-blue-300 font-bold tracking-widest uppercase mb-1">Location</p>
                  <p className="text-sm text-white/80">Malaysia, remote-friendly</p>
                </div>
                <div>
                  <p className="text-[0.625rem] text-blue-300 font-bold tracking-widest uppercase mb-1">Quickest way</p>
                  <a href={waLink} target="_blank" rel="noopener noreferrer" className="text-sm text-white font-medium underline underline-offset-2 hover:text-blue-300 transition-colors">
                    WhatsApp {profile.links.whatsapp}
                  </a>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal variant="right">
            {status === "success" ? (
              <div className="p-8 bg-white/5 border border-white/10">
                <p className="text-sm font-bold text-emerald mb-2">Message sent.</p>
                <p className="text-sm text-white/70">I&apos;ll get back to you within 24 hours.</p>
                <button onClick={() => setStatus("idle")} className="text-xs text-white/50 hover:text-white mt-4 underline underline-offset-2 transition-colors">
                  Send another
                </button>
              </div>
            ) : (
              <form ref={formRef} onSubmit={handleSubmit} noValidate className="space-y-4">
                <input type="text" name="website" value={form.website} onChange={handleChange} tabIndex={-1} aria-hidden="true" autoComplete="off" className="hidden" />
                <div className="space-y-px">
                  <input name="name" type="text" placeholder="Your name" value={form.name} onChange={handleChange} disabled={status === "loading"}
                    className="w-full bg-white/5 border border-white/10 px-4 py-3 text-sm text-white placeholder:text-white/30 outline-none focus:border-blue transition-colors disabled:opacity-50" />
                  {errors.name && <p className="text-xs text-red-400 px-1">✗ {errors.name}</p>}
                  <input name="email" type="email" placeholder="you@example.com" value={form.email} onChange={handleChange} disabled={status === "loading"}
                    className="w-full bg-white/5 border border-white/10 px-4 py-3 text-sm text-white placeholder:text-white/30 outline-none focus:border-blue transition-colors disabled:opacity-50" />
                  {errors.email && <p className="text-xs text-red-400 px-1">✗ {errors.email}</p>}
                  <input name="subject" type="text" placeholder="What's this about?" value={form.subject} onChange={handleChange} disabled={status === "loading"}
                    className="w-full bg-white/5 border border-white/10 px-4 py-3 text-sm text-white placeholder:text-white/30 outline-none focus:border-blue transition-colors disabled:opacity-50" />
                  {errors.subject && <p className="text-xs text-red-400 px-1">✗ {errors.subject}</p>}
                  <textarea name="message" value={form.message} onChange={handleChange} disabled={status === "loading"} rows={5} placeholder="Tell me about your project..."
                    className="w-full bg-white/5 border border-white/10 px-4 py-3 text-sm text-white placeholder:text-white/30 outline-none focus:border-blue transition-colors disabled:opacity-50 resize-none" />
                  <div className="flex justify-between px-1 pt-1">
                    {errors.message ? <p className="text-xs text-red-400">✗ {errors.message}</p> : <span />}
                    <span className={`text-xs ${charsLeft < 200 ? "text-red-400" : "text-white/40"}`}>{charsLeft.toLocaleString()} chars</span>
                  </div>
                </div>
                {status === "error" && serverMsg && <p className="text-xs text-red-400 border border-red-400/30 px-4 py-3">✗ {serverMsg}</p>}
                <button type="submit" disabled={status === "loading"}
                  className="w-full bg-blue text-white px-6 py-3.5 text-sm font-bold hover:bg-white hover:text-navy transition-colors disabled:opacity-50">
                  {status === "loading" ? "Sending..." : "Send message"}
                </button>
              </form>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
