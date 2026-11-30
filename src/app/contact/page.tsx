"use client";

import React, { useEffect, useState } from "react";
import { SITE } from "@/data/portfolio";
import { usePortfolio } from "@/components/PortfolioContext";
import { Magnetic } from "@/components/Magnetic";

export default function ContactPage() {
  const { setActiveSection, setBgColor } = usePortfolio();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  useEffect(() => {
    setBgColor("#050505");
    setActiveSection({ number: "05", label: "Contact" });
  }, [setActiveSection, setBgColor]);

  const buildGmailComposeUrl = () => {
    const subject = encodeURIComponent(`Portfolio Inquiry from ${name.trim()}`);
    const body = encodeURIComponent(
      `${message.trim()}\n\n---\nFrom: ${name.trim()} (${email.trim()})`
    );
    return `${SITE.gmailUrl}&su=${subject}&body=${body}`;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    window.open(buildGmailComposeUrl(), "_blank", "noopener,noreferrer");
    setSent(true);
  };

  return (
    <main className="min-h-screen pt-32 pb-24 px-5 sm:px-8 md:px-12 flex flex-col justify-between">
      <div className="max-w-4xl mx-auto w-full">
        <span className="font-comic text-2xl text-[#E62429] block mb-3">
          ISSUE #05 — CONTACT
        </span>
        <h1 className="font-display glitch text-[clamp(44px,7.5vw,92px)] leading-[0.88] text-[#ECECEC] mb-6">
          LET&apos;S BUILD SOMETHING<span className="text-[#E62429]">.</span>
        </h1>
        <p className="font-body text-[#8B8B92] max-w-[54ch] mb-12">
          Available for select engineering work, system architecture, and
          product builds.
        </p>

        {sent ? (
          <div className="p-8 bg-[#16161A] hairline-all mb-12">
            <span className="font-comic text-2xl text-[#E62429] block mb-2">
              GMAIL COMPOSE OPENED
            </span>
            <p className="font-body text-[#ECECEC] max-w-[54ch] mb-6">
              Thanks, {name}. Your pre-filled message has been opened in Gmail
              addressed to{" "}
              <a
                href={buildGmailComposeUrl()}
                target="_blank"
                rel="noreferrer"
                className="text-[#E62429] underline underline-offset-4"
              >
                {SITE.email}
              </a>
              .
            </p>
            <button
              type="button"
              onClick={() => {
                setSent(false);
                setName("");
                setEmail("");
                setMessage("");
              }}
              className="font-label text-[13px] text-[#ECECEC] hairline-b pb-1 cursor-pointer"
            >
              Write another message
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6 mb-14 max-w-2xl">
            <div>
              <label
                htmlFor="contact-name"
                className="block font-label text-[13px] text-[#8B8B92] mb-2"
              >
                Your name
              </label>
              <input
                id="contact-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Jane Doe"
                className="w-full bg-[#0B0B0D] text-[#ECECEC] px-4 py-3.5 hairline-all focus:outline-none focus:border-[#E62429] font-body"
              />
            </div>

            <div>
              <label
                htmlFor="contact-email"
                className="block font-label text-[13px] text-[#8B8B92] mb-2"
              >
                Email address
              </label>
              <input
                id="contact-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="jane@company.com"
                className="w-full bg-[#0B0B0D] text-[#ECECEC] px-4 py-3.5 hairline-all focus:outline-none focus:border-[#E62429] font-body"
              />
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block font-label text-[13px] text-[#8B8B92] mb-2"
              >
                What are we building
              </label>
              <textarea
                id="contact-message"
                required
                rows={5}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Scope, timeline, and what matters most."
                className="w-full bg-[#0B0B0D] text-[#ECECEC] px-4 py-3.5 hairline-all focus:outline-none focus:border-[#E62429] font-body resize-y"
              />
            </div>

            <Magnetic>
              <button
                type="submit"
                className="inline-flex items-center justify-center rounded-full bg-[#E62429] text-[#050505] font-label text-[13px] md:text-[14px] px-8 py-4 hover:bg-[#ECECEC] transition-colors cursor-pointer"
              >
                Send a message
              </button>
            </Magnetic>
          </form>
        )}

        {/* Direct links */}
        <div className="pt-8 hairline-t flex flex-wrap items-center gap-6 font-label text-[13px] text-[#ECECEC]">
          <a
            href={SITE.gmailUrl}
            target="_blank"
            rel="noreferrer"
            className="hover:text-[#E62429] transition-colors"
          >
            {SITE.email}
          </a>
          <a
            href={SITE.github}
            target="_blank"
            rel="noreferrer"
            className="hover:text-[#E62429] transition-colors"
          >
            GitHub
          </a>
          <a
            href={SITE.resumeUrl}
            download="Niranjan_Katwal_CV.pdf"
            className="hover:text-[#E62429] transition-colors"
          >
            Resume / CV
          </a>
        </div>
      </div>

      <footer className="max-w-4xl mx-auto w-full pt-12 mt-12 hairline-t flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 font-label text-[12px] text-[#8B8B92]">
        <span>{SITE.nepaliGreeting}</span>
        <div className="flex items-center gap-3">
          <span>
            © {SITE.copyrightYear} {SITE.shortName}
          </span>
          <img
            src="/signature.png"
            alt="Niranjan Katwal signature"
            className="h-11 w-auto opacity-90 select-none pointer-events-none"
          />
        </div>
      </footer>
    </main>
  );
}
