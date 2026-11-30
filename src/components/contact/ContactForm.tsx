"use client";

import { useState, type FormEvent } from "react";
import { Send, CheckCircle2, AlertCircle } from "lucide-react";

type Status =
  | { type: "idle" }
  | { type: "submitting" }
  | { type: "success"; message: string }
  | { type: "error"; message: string };

export function ContactForm() {
  const [status, setStatus] = useState<Status>({ type: "idle" });
  const [formData, setFormData] = useState({
    name: "",
    mobile: "",
    email: "",
    subject: "",
    message: "",
  });

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus({ type: "submitting" });

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = (await res.json()) as { ok?: boolean; message?: string };

      if (!res.ok || !data.ok) {
        setStatus({
          type: "error",
          message:
            data.message ||
            "Unable to send your enquiry right now. Please call reception directly.",
        });
        return;
      }

      setStatus({
        type: "success",
        message:
          data.message ||
          "Thank you for your enquiry. Our reception team will get back to you soon.",
      });
      setFormData({ name: "", mobile: "", email: "", subject: "", message: "" });
    } catch {
      setStatus({
        type: "error",
        message:
          "Network error while sending your enquiry. Please call reception directly.",
      });
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="name"
            className="block text-sm font-medium text-deep-green"
          >
            Name <span className="text-red-700">*</span>
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            value={formData.name}
            onChange={(e) =>
              setFormData((p) => ({ ...p, name: e.target.value }))
            }
            className="mt-1.5 w-full rounded-md border border-forest/25 bg-ivory/50 px-3.5 py-2.5 text-sm text-charcoal focus:border-forest focus:outline-none focus:ring-1 focus:ring-forest"
            placeholder="Your full name"
          />
        </div>

        <div>
          <label
            htmlFor="mobile"
            className="block text-sm font-medium text-deep-green"
          >
            Mobile Number <span className="text-red-700">*</span>
          </label>
          <input
            id="mobile"
            name="mobile"
            type="tel"
            required
            value={formData.mobile}
            onChange={(e) =>
              setFormData((p) => ({ ...p, mobile: e.target.value }))
            }
            className="mt-1.5 w-full rounded-md border border-forest/25 bg-ivory/50 px-3.5 py-2.5 text-sm text-charcoal focus:border-forest focus:outline-none focus:ring-1 focus:ring-forest"
            placeholder="+91 ..."
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="email"
            className="block text-sm font-medium text-deep-green"
          >
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            value={formData.email}
            onChange={(e) =>
              setFormData((p) => ({ ...p, email: e.target.value }))
            }
            className="mt-1.5 w-full rounded-md border border-forest/25 bg-ivory/50 px-3.5 py-2.5 text-sm text-charcoal focus:border-forest focus:outline-none focus:ring-1 focus:ring-forest"
            placeholder="you@example.com"
          />
        </div>

        <div>
          <label
            htmlFor="subject"
            className="block text-sm font-medium text-deep-green"
          >
            Subject <span className="text-red-700">*</span>
          </label>
          <input
            id="subject"
            name="subject"
            type="text"
            required
            value={formData.subject}
            onChange={(e) =>
              setFormData((p) => ({ ...p, subject: e.target.value }))
            }
            className="mt-1.5 w-full rounded-md border border-forest/25 bg-ivory/50 px-3.5 py-2.5 text-sm text-charcoal focus:border-forest focus:outline-none focus:ring-1 focus:ring-forest"
            placeholder="Room / General Enquiry"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="message"
          className="block text-sm font-medium text-deep-green"
        >
          Message <span className="text-red-700">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          required
          value={formData.message}
          onChange={(e) =>
            setFormData((p) => ({ ...p, message: e.target.value }))
          }
          className="mt-1.5 w-full rounded-md border border-forest/25 bg-ivory/50 px-3.5 py-2.5 text-sm text-charcoal focus:border-forest focus:outline-none focus:ring-1 focus:ring-forest"
          placeholder="How can we assist you?"
        />
      </div>

      {status.type === "success" && (
        <div
          role="status"
          className="flex items-start gap-2.5 rounded-md border border-forest/30 bg-forest/10 p-3.5 text-sm text-deep-green"
        >
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-forest" />
          <span>{status.message}</span>
        </div>
      )}

      {status.type === "error" && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-md border border-red-300 bg-red-50 p-3.5 text-sm text-red-900"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-700" />
          <span>{status.message}</span>
        </div>
      )}

      <button
        type="submit"
        disabled={status.type === "submitting"}
        className="inline-flex items-center gap-2 rounded-full bg-gold px-7 py-3 text-sm font-semibold text-charcoal transition-colors hover:bg-gold-hover disabled:opacity-60"
      >
        <Send className="h-4 w-4 text-gold" aria-hidden="true" />
        <span>
          {status.type === "submitting" ? "Sending..." : "Send Enquiry"}
        </span>
      </button>
    </form>
  );
}
