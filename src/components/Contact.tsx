import emailjs from "@emailjs/browser";
import { useState, type FormEvent } from "react";
import { copy } from "../content";
import Arrow from "./Arrow";
import PageHero from "./PageHero";
import ReasonIcon from "./ReasonIcon";

const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
// Le limiteur EmailJS utilise localStorage par défaut; ce stockage reste en mémoire.
const emailjsRateLimitStorage = new Map<string, string>();

if (publicKey) {
  emailjs.init({
    publicKey,
    blockHeadless: true,
    limitRate: { id: "contact-form", throttle: 30000 },
    storageProvider: {
      get: async (key) => emailjsRateLimitStorage.get(key),
      set: async (key, value) => {
        emailjsRateLimitStorage.set(key, value);
      },
      remove: async (key) => {
        emailjsRateLimitStorage.delete(key);
      },
    },
  });
}

let submissionCount = 0;
let lastSubmissionAt = 0;

type FormStatus = "sending" | "invalid" | "tooManyLinks" | "tooManyAttempts" | "error";

export default function Contact({ t }: { t: typeof copy.fr | typeof copy.en }) {
  const [sendConfirmationOpen, setSendConfirmationOpen] = useState(false);
  const [formStatus, setFormStatus] = useState<FormStatus | null>(null);
  const isFr = t === copy.fr;

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);

    setSendConfirmationOpen(false);
    setFormStatus(null);

    if (String(formData.get("contact_hp") ?? "").trim()) {
      return;
    }

    const name = String(formData.get("name") ?? "");
    const email = String(formData.get("email") ?? "").trim();
    const message = String(formData.get("message") ?? "");
    const links = message.match(/https?:\/\/\S*/gi) ?? [];

    if (
      !name.trim() ||
      name.length > 100 ||
      !email ||
      email.length > 150 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
      !message.trim() ||
      message.length > 3000 ||
      message.trim().length < 10
    ) {
      setFormStatus("invalid");
      return;
    }

    if (links.length > 2) {
      setFormStatus("tooManyLinks");
      return;
    }

    if (submissionCount >= 3 || Date.now() - lastSubmissionAt < 30000) {
      setFormStatus("tooManyAttempts");
      return;
    }

    if (!serviceId || !templateId || !publicKey) {
      setFormStatus("error");
      return;
    }

    lastSubmissionAt = Date.now();
    setFormStatus("sending");

    try {
      await emailjs.sendForm(serviceId, templateId, form);
      submissionCount += 1;
      form.reset();
      setFormStatus(null);
      setSendConfirmationOpen(true);
    } catch {
      setFormStatus("error");
    }
  };

  return (
    <main>
      <PageHero title={t.contactTitle} text={t.contactText} />
      <section className="container contact-grid">
        <div className="contact-card">
          <p className="eyebrow">InRED Africa</p>
          <h2>{t.contactUs}</h2>
          <dl>
            {Array.from({ length: t.address.length / 2 }).map((_, i) => (
              <div key={t.address[i * 2]}>
                <dt>{t.address[i * 2]}</dt>
                <dd>
                  {i === 2 ? (
                    <a href="mailto:contact@inredafrica.org">{t.address[i * 2 + 1]}</a>
                  ) : i === 3 ? (
                    <a href="tel:+2290160833631">{t.address[i * 2 + 1]}</a>
                  ) : (
                    t.address[i * 2 + 1]
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </div>
        <form onSubmit={handleSubmit} noValidate>
          <label htmlFor="contact-name">
            {t.form[0]}
            <input id="contact-name" name="name" required maxLength={100} autoComplete="name" />
          </label>
          <label htmlFor="contact-email">
            {t.form[1]}
            <input
              id="contact-email"
              name="email"
              type="email"
              required
              maxLength={150}
              autoComplete="email"
            />
          </label>
          <label htmlFor="contact-message">
            {t.form[2]}
            <textarea
              id="contact-message"
              name="message"
              required
              maxLength={3000}
              minLength={10}
              rows={6}
            />
          </label>
          <div
            aria-hidden="true"
            style={{
              position: "absolute",
              left: -10000,
              width: 1,
              height: 1,
              padding: 0,
              margin: -1,
              overflow: "hidden",
              clip: "rect(0, 0, 0, 0)",
              whiteSpace: "nowrap",
              border: 0,
            }}
          >
            <input
              id="contact-hp"
              name="contact_hp"
              type="text"
              autoComplete="off"
              readOnly
              aria-hidden={true}
              tabIndex={-1}
            />
          </div>
          {formStatus && (
            <p
              role={formStatus === "sending" ? "status" : "alert"}
              aria-live={formStatus === "sending" ? "polite" : "assertive"}
            >
              {t.contactForm[formStatus]}
            </p>
          )}
          <button className="pill pill-green" type="submit" disabled={formStatus === "sending"}>
            <span>{formStatus === "sending" ? t.contactForm.sending : t.form[3]}</span>
            <Arrow />
          </button>
        </form>
      </section>
      {sendConfirmationOpen && (
        <div className="send-modal-backdrop" onMouseDown={() => setSendConfirmationOpen(false)}>
          <div
            className="send-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="send-modal-title"
            onMouseDown={(event) => event.stopPropagation()}
          >
            <button
              className="send-modal-close"
              type="button"
              onClick={() => setSendConfirmationOpen(false)}
              aria-label={isFr ? "Fermer la confirmation" : "Close confirmation"}
            >
              ×
            </button>
            <ReasonIcon />
            <h2 id="send-modal-title">{t.contactForm.success}</h2>
            <p role="status">{t.contactForm.successDetails}</p>
            <button
              className="pill pill-green"
              type="button"
              onClick={() => setSendConfirmationOpen(false)}
            >
              <span>{isFr ? "Fermer" : "Close"}</span>
              <Arrow />
            </button>
          </div>
        </div>
      )}
    </main>
  );
}
