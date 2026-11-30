"use client";

import { useState, type FormEvent } from "react";
import { Send, CheckCircle2, Copy } from "lucide-react";
import { PROFILE } from "@/data/portfolio";

export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [copied, setCopied] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const body = `Hi Shahriar,\n\n${message}\n\nBest,\n${name || ""}${email ? `\n${email}` : ""}`;
    const mailtoUrl = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
      subject || "Portfolio Inquiry"
    )}&body=${encodeURIComponent(body)}`;
    window.location.href = mailtoUrl;
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard blocked
    }
  };

  return (
    <div className="card-lift rounded-3xl border border-[#E3E0D7] bg-[#FFFFFF] p-6 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-xl font-semibold text-[#17191C]">Send a Message</h2>

        <button
          type="button"
          onClick={handleCopyEmail}
          className="inline-flex items-center gap-1.5 rounded-full border border-[#DCD8CE] bg-[#F7F6F2] px-3.5 py-1.5 font-mono-code text-xs font-medium text-[#17191C] transition-colors hover:border-[#17191C]"
        >
          {copied ? (
            <>
              <CheckCircle2 className="h-3.5 w-3.5 text-[#2E7D32]" />
              Copied
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" />
              Copy Email
            </>
          )}
        </button>
      </div>

      <form onSubmit={handleSubmit} className="mt-5 space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="contact-name"
              className="block text-xs font-semibold text-[#464B54]"
            >
              Name
            </label>
            <input
              id="contact-name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              className="mt-1.5 w-full rounded-xl border border-[#DCD8CE] bg-[#F7F6F2] px-4 py-2.5 text-sm text-[#17191C] placeholder-[#8C919B] focus:border-[#17191C] focus:bg-[#FFFFFF] focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="contact-email"
              className="block text-xs font-semibold text-[#464B54]"
            >
              Email
            </label>
            <input
              id="contact-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="mt-1.5 w-full rounded-xl border border-[#DCD8CE] bg-[#F7F6F2] px-4 py-2.5 text-sm text-[#17191C] placeholder-[#8C919B] focus:border-[#17191C] focus:bg-[#FFFFFF] focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="contact-subject"
            className="block text-xs font-semibold text-[#464B54]"
          >
            Subject
          </label>
          <input
            id="contact-subject"
            type="text"
            required
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="Subject"
            className="mt-1.5 w-full rounded-xl border border-[#DCD8CE] bg-[#F7F6F2] px-4 py-2.5 text-sm text-[#17191C] placeholder-[#8C919B] focus:border-[#17191C] focus:bg-[#FFFFFF] focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="contact-message"
            className="block text-xs font-semibold text-[#464B54]"
          >
            Message
          </label>
          <textarea
            id="contact-message"
            rows={4}
            required
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Write your message..."
            className="mt-1.5 w-full rounded-xl border border-[#DCD8CE] bg-[#F7F6F2] px-4 py-3 text-sm text-[#17191C] placeholder-[#8C919B] focus:border-[#17191C] focus:bg-[#FFFFFF] focus:outline-none"
          />
        </div>

        <button
          type="submit"
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#17191C] px-6 py-2.5 text-sm font-semibold text-[#F7F6F2] transition-colors hover:bg-[#2B3037] sm:w-auto"
        >
          <Send className="h-4 w-4" />
          Send Message
        </button>
      </form>
    </div>
  );
}
