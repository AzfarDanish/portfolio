"use client";

import { useState, useRef } from "react";
import { profile } from "@/lib/data";

type Status = "idle" | "loading" | "success" | "error";

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
  website: string; // honeypot
}

const INITIAL: FormState = {
  name: "",
  email: "",
  subject: "",
  message: "",
  website: "",
};

const MAX_MESSAGE = 5000;

export default function Contact() {
  const [form, setForm] = useState<FormState>(INITIAL);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [serverMsg, setServerMsg] = useState("");
  const formRef = useRef<HTMLFormElement>(null);

  function validate(): boolean {
    const next: typeof errors = {};
    if (!form.name.trim() || form.name.trim().length < 2)
      next.name = "Name must be at least 2 characters.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      next.email = "Enter a valid email address.";
    if (!form.subject.trim() || form.subject.trim().length < 3)
      next.subject = "Subject must be at least 3 characters.";
    if (!form.message.trim() || form.message.trim().length < 10)
      next.message = "Message must be at least 10 characters.";
    if (form.message.length > MAX_MESSAGE)
      next.message = `Message must be under ${MAX_MESSAGE} characters.`;
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormState]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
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
        setServerMsg(json.message ?? "Something went wrong.");
      }
    } catch {
      setStatus("error");
      setServerMsg("Network error. Check your connection and try again.");
    }
  }

  const charsLeft = MAX_MESSAGE - form.message.length;
  const isLoading = status === "loading";

  return (
    <section id="contact" className="py-20 md:py-28 px-6 md:px-12 lg:px-16 w-full">
      {/* Section header */}
      <div className="flex items-center gap-4 mb-16">
        <span className="font-mono text-xs text-muted tracking-widest uppercase">
          $ mail --to {profile.links.email.replace("mailto:", "")}
        </span>
        <div className="h-px flex-1 bg-[#e2e2e2]" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
        {/* Left: copy */}
        <div>
          <h2 className="text-4xl md:text-5xl font-sans font-light leading-tight text-ink mb-6">
            $ echo &quot;hello&quot; &gt; /dev/mail
          </h2>
          <p className="font-mono text-sm text-muted leading-relaxed mb-8">
            <span className="text-muted">$ </span>Have a project, collaboration, or just want to say hello?
          </p>

          <div className="space-y-4">
            {[
              {
                label: "Response time",
                value: "Usually within 24 hours",
              },
              {
                label: "Open to",
                value: "Collaborations, internships, freelance, workshops",
              },
              {
                label: "Location",
                value: "Malaysia (remote-friendly)",
              },
            ].map((item) => (
              <div key={item.label} className="flex flex-col gap-0.5">
                <span className="font-mono text-[0.625rem] text-muted tracking-widest uppercase">
                  {item.label}
                </span>
                <span className="font-mono text-sm text-ink">&gt; {item.value}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right: form */}
        <div>
          {status === "success" ? (
            <div className="border border-[#e2e2e2] p-8 flex flex-col items-start gap-4">
              <div className="font-mono text-xs text-accent tracking-widest uppercase">
                ✓ Message sent (200 OK)
              </div>
              <p className="font-mono text-sm text-ink leading-snug">
                &gt; Thanks for reaching out. I&apos;ll get back to you soon.
              </p>
              <button
                onClick={() => setStatus("idle")}
                className="font-mono text-xs text-muted hover:text-accent transition-colors mt-2"
              >
                $ mail --compose-new
              </button>
            </div>
          ) : (
            <form
              ref={formRef}
              onSubmit={handleSubmit}
              noValidate
              className="space-y-4"
            >
              {/* Honeypot */}
              <input
                type="text"
                name="website"
                value={form.website}
                onChange={handleChange}
                tabIndex={-1}
                aria-hidden="true"
                autoComplete="off"
                style={{ display: "none" }}
              />

              {/* Terminal-style form fields with flags */}
              <div className="space-y-0 border border-[#e2e2e2] divide-y divide-[#e2e2e2]">
                <FieldWithFlag
                  flag="--name"
                  name="name"
                  type="text"
                  value={form.name}
                  error={errors.name}
                  disabled={isLoading}
                  onChange={handleChange}
                  placeholder="Azfar"
                />
                <FieldWithFlag
                  flag="--email"
                  name="email"
                  type="email"
                  value={form.email}
                  error={errors.email}
                  disabled={isLoading}
                  onChange={handleChange}
                  placeholder="you@example.com"
                />
                <FieldWithFlag
                  flag="--subject"
                  name="subject"
                  type="text"
                  value={form.subject}
                  error={errors.subject}
                  disabled={isLoading}
                  onChange={handleChange}
                  placeholder="What's this about?"
                />
                <div className="flex flex-col">
                  <div className="flex items-center border-b border-[#e2e2e2] px-4 py-1.5">
                    <span className="font-mono text-[0.6875rem] text-muted tracking-wide uppercase shrink-0 mr-4">
                      --message
                    </span>
                    <span className="font-mono text-[0.625rem] text-muted">
                      {isLoading ? "sending..." : ""}
                    </span>
                  </div>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    disabled={isLoading}
                    rows={6}
                    placeholder="Tell me about your project, idea, or question..."
                    className={`w-full bg-transparent px-4 py-3 font-mono text-sm text-ink placeholder:text-[#c0c0c0] resize-none outline-none disabled:opacity-50 ${
                      errors.message ? "border-red-400" : ""
                    }`}
                  />
                  <div className="flex justify-between items-center px-4 pb-2">
                    {errors.message ? (
                      <p className="font-mono text-[0.625rem] text-red-500">✗ {errors.message}</p>
                    ) : (
                      <span />
                    )}
                    <span className={`font-mono text-[0.625rem] ${charsLeft < 200 ? "text-red-400" : "text-muted"}`}>
                      {charsLeft.toLocaleString()} chars remaining
                    </span>
                  </div>
                </div>
              </div>

              {/* Server error */}
              {status === "error" && serverMsg && (
                <p className="font-mono text-xs text-red-500 border border-red-200 bg-red-50 px-4 py-3">
                  ✗ Error: {serverMsg}
                </p>
              )}

              {/* Submit */}
              <button
                type="submit"
                disabled={isLoading}
                className="w-full flex items-center justify-center gap-2 bg-ink text-paper px-6 py-3.5 font-mono text-xs tracking-wide hover:bg-accent transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? (
                  <>
                    <Spinner />
                    Sending message...
                  </>
                ) : (
                  <>
                    $ mail --send
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                      <path d="M2 6h8M7 3l3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

// ── Sub-components ─────────────────────────────────────────────────────────────

interface FieldWithFlagProps {
  flag: string;
  name: string;
  type: string;
  value: string;
  error?: string;
  disabled: boolean;
  placeholder: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

function FieldWithFlag({
  flag,
  name,
  type,
  value,
  error,
  disabled,
  placeholder,
  onChange,
}: FieldWithFlagProps) {
  return (
    <div className="flex flex-col">
      <div className="flex items-center border-b border-[#e2e2e2]">
        <span className="font-mono text-[0.6875rem] text-muted tracking-wide uppercase px-3 md:px-4 py-1.5 shrink-0 border-r border-[#e2e2e2] min-w-[60px] md:min-w-[80px]">
          {flag}
        </span>
        <input
          id={name}
          name={name}
          type={type}
          value={value}
          onChange={onChange}
          disabled={disabled}
          placeholder={placeholder}
          autoComplete={type === "email" ? "email" : "off"}
          className="w-full bg-transparent px-4 py-2.5 font-mono text-sm text-ink placeholder:text-[#c0c0c0] outline-none disabled:opacity-50"
        />
      </div>
      {error && (
        <p className="font-mono text-[0.625rem] text-red-500 px-4 pb-1">✗ {error}</p>
      )}
    </div>
  );
}

function Spinner() {
  return (
    <svg className="animate-spin" width="12" height="12" viewBox="0 0 12 12" fill="none">
      <circle cx="6" cy="6" r="5" stroke="currentColor" strokeWidth="1.5" strokeOpacity="0.3" />
      <path d="M11 6a5 5 0 0 0-5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}
