"use client";

import { useRef, useState, type FormEvent } from "react";
import { SiteNavigation } from "@/components/layout/site-navigation";
import styles from "./kontakt-page.module.css";

type ContactValues = {
  name: string;
  surname: string;
  email: string;
  message: string;
};

type ContactErrors = Partial<Record<keyof ContactValues, string>>;

const initialValues: ContactValues = { name: "", surname: "", email: "", message: "" };

function validate(values: ContactValues): ContactErrors {
  const errors: ContactErrors = {};
  if (!values.name.trim()) errors.name = "Enter your name.";
  if (!values.email.trim()) {
    errors.email = "Enter your email address.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = "Use the format alex@example.com.";
  }
  if (!values.message.trim()) errors.message = "Enter your message.";
  return errors;
}

export default function ContactPage() {
  const [values, setValues] = useState<ContactValues>(initialValues);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [showRequiredSummary, setShowRequiredSummary] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const summaryRef = useRef<HTMLDivElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);

  function updateField(field: keyof ContactValues, value: string) {
    const nextValues = { ...values, [field]: value };
    setValues(nextValues);

    if (errors[field]) {
      setErrors(validate(nextValues));
    }
    if (showRequiredSummary) {
      setShowRequiredSummary(!nextValues.name.trim() || !nextValues.email.trim() || !nextValues.message.trim());
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);

    const missingRequired = !values.name.trim() || !values.email.trim() || !values.message.trim();
    setShowRequiredSummary(missingRequired);

    if (Object.keys(nextErrors).length > 0) {
      requestAnimationFrame(() => {
        if (missingRequired) summaryRef.current?.focus();
        else emailRef.current?.focus();
      });
      return;
    }

    setIsSuccess(true);
  }

  function returnToForm() {
    setIsSuccess(false);
    setValues(initialValues);
    setErrors({});
    setShowRequiredSummary(false);
  }

  function previewSuccess() {
    setIsSuccess(true);
  }

  const hasRequiredErrors = showRequiredSummary;

  return (
    <main className={styles.page}>
      <SiteNavigation activeHref="/kontakt" variant="standard" />
      <section className={`${styles.contactRegion} ${hasRequiredErrors ? styles.contactRegionWithSummary : ""}`} aria-label="Contact form">
        <header className={styles.intro}>
          <h1 className={styles.title}>Kontakt</h1>
          <p className={styles.introText}>
            Har du spørgsmål til mine projekter, ønsker at samarbejde eller vil drøfte en jobmulighed? Du er meget velkommen til at kontakte mig. Jeg glæder mig til at høre fra dig.
          </p>
        </header>
        {isSuccess ? (
          <section className={styles.successCard} aria-labelledby="success-title">
            <div className={styles.successMessage}>
              <h1 id="success-title">Submission successful</h1>
              <p>This is a prototype preview. No message was sent.</p>
            </div>
            <button type="button" className={styles.submitButton} onClick={returnToForm}>
              Back to form
            </button>
          </section>
        ) : (
          <>
            {hasRequiredErrors && (
              <div className={styles.validationSummary} role="alert" tabIndex={-1} ref={summaryRef}>
                <p className={styles.summaryTitle}>Complete the required fields</p>
                <p>Name, email and message are required.</p>
              </div>
            )}

            <form className={`${styles.formCard} ${hasRequiredErrors ? styles.formCardWithSummary : ""}`} onSubmit={handleSubmit} noValidate>
              <div className={styles.fields}>
                <div className={styles.field}>
                  <label htmlFor="contact-name">Name</label>
                  <input
                    ref={nameRef}
                    autoComplete="name"
                    id="contact-name"
                    name="name"
                    placeholder="Value"
                    value={values.name}
                    onChange={(event) => updateField("name", event.target.value)}
                    aria-required="true"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? "contact-name-error" : undefined}
                  />
                  {errors.name && <span className={styles.errorText} id="contact-name-error">{errors.name}</span>}
                </div>

                <div className={styles.field}>
                  <label htmlFor="contact-surname">Surname</label>
                  <input
                    autoComplete="family-name"
                    id="contact-surname"
                    name="surname"
                    placeholder="Value"
                    value={values.surname}
                    onChange={(event) => updateField("surname", event.target.value)}
                  />
                </div>

                <div className={styles.field}>
                  <label htmlFor="contact-email">Email</label>
                  <input
                    ref={emailRef}
                    autoComplete="email"
                    id="contact-email"
                    name="email"
                    type="email"
                    placeholder="Value"
                    value={values.email}
                    onChange={(event) => updateField("email", event.target.value)}
                    aria-required="true"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? "contact-email-error" : undefined}
                  />
                  {errors.email && <span className={styles.errorText} id="contact-email-error">{errors.email}</span>}
                </div>

                <div className={styles.field}>
                  <label htmlFor="contact-message">Message</label>
                  <textarea
                    ref={messageRef}
                    id="contact-message"
                    name="message"
                    placeholder="Value"
                    value={values.message}
                    onChange={(event) => updateField("message", event.target.value)}
                    aria-required="true"
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? "contact-message-error" : undefined}
                  />
                  {errors.message && <span className={styles.errorText} id="contact-message-error">{errors.message}</span>}
                </div>
              </div>

              <button type="submit" className={styles.submitButton}>Send</button>
            </form>

            {hasRequiredErrors && (
              <button type="button" className={styles.previewSuccess} onClick={previewSuccess}>
                Preview success (demo) →
              </button>
            )}
          </>
        )}
      </section>
    </main>
  );
}
