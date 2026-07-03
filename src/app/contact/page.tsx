"use client";

import { useState, useRef } from "react";

export default function ContactPage() {
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!formRef.current) return;

    const formData = new FormData(formRef.current);
    const body = {
      from_name:  formData.get("from_name")  as string,
      from_email: formData.get("from_email") as string,
      message:    formData.get("message")    as string,
    };

    setStatus("sending");
    setErrorMsg("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      const data = await res.json();

      if (res.ok) {
        setStatus("success");
        formRef.current.reset();
      } else {
        setErrorMsg(data.error || "Something went wrong.");
        setStatus("error");
      }
    } catch {
      setErrorMsg("Server ekata connect wenna bari una. Karunakara otra try karanna.");
      setStatus("error");
    }
  }

  return (
    <>
      <section className="bg-maroon text-cream">
        <div className="mx-auto max-w-6xl px-5 py-16 lg:py-20">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-orange-soft">
            Contact Us
          </p>
          <h1 className="mt-4 max-w-2xl font-display text-4xl font-semibold leading-tight sm:text-5xl">
            We&apos;d love to hear from you
          </h1>
        </div>
        <div className="thread-divider" aria-hidden />
      </section>

      <section className="mx-auto max-w-5xl px-5 py-16 lg:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <h2 className="font-display text-2xl font-semibold text-green">
              Reach us directly
            </h2>
            <ul className="mt-6 space-y-5 text-sm text-charcoal/80">
              <li>
                <span className="block font-semibold text-charcoal">Email</span>
                <a href="mailto:rasika@sarvodaya.org" className="focus-ring rounded text-maroon">
                  rasika@sarvodaya.org
                </a>
              </li>
              <li>
                <span className="block font-semibold text-charcoal">Location</span>
                Colombo, Sri Lanka
              </li>
              <li>
                <span className="block font-semibold text-charcoal">Network</span>
                34 District Volunteer Coordinators across the north, south, east, and west.
              </li>
            </ul>
          </div>

          <div className="rounded-2xl border border-charcoal/10 bg-white/70 p-7">
            {status === "success" ? (
              <div className="flex h-full flex-col items-center justify-center text-center py-10">
                <div className="text-4xl mb-4">✅</div>
                <h2 className="font-display text-2xl font-semibold text-green">
                  Message sent!
                </h2>
                <p className="mt-3 text-sm text-charcoal/75">
                  Thank you for reaching out. Our team will get back to you soon.
                </p>
                <button
                  onClick={() => setStatus("idle")}
                  className="focus-ring mt-6 rounded-full border border-maroon/30 px-6 py-2 text-sm font-semibold text-maroon hover:bg-maroon/5"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form ref={formRef} onSubmit={handleSubmit} className="flex flex-col gap-5">
                <div>
                  <label htmlFor="from_name" className="block text-sm font-semibold text-charcoal">
                    Full name
                  </label>
                  <input
                    id="from_name"
                    name="from_name"
                    type="text"
                    required
                    className="focus-ring mt-2 w-full rounded-lg border border-charcoal/15 bg-white px-4 py-2.5 text-sm outline-none"
                    placeholder="Your name"
                  />
                </div>

                <div>
                  <label htmlFor="from_email" className="block text-sm font-semibold text-charcoal">
                    Email address
                  </label>
                  <input
                    id="from_email"
                    name="from_email"
                    type="email"
                    required
                    className="focus-ring mt-2 w-full rounded-lg border border-charcoal/15 bg-white px-4 py-2.5 text-sm outline-none"
                    placeholder="you@example.com"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-semibold text-charcoal">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    className="focus-ring mt-2 w-full rounded-lg border border-charcoal/15 bg-white px-4 py-2.5 text-sm outline-none"
                    placeholder="How can we help?"
                  />
                </div>

                {status === "error" && (
                  <p className="rounded-lg bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700">
                    ⚠️ {errorMsg}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="focus-ring mt-2 rounded-full bg-orange px-7 py-3 text-sm font-semibold text-charcoal transition-colors hover:bg-orange-soft disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {status === "sending" ? "Sending..." : "Send Message"}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
