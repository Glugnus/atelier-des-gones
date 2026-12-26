"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FormInput, FormSelect, FormTextarea } from "@/components/ui/form-field";
import type { Dictionary } from "@/i18n/get-dictionary";

interface QuoteFormProps {
  copy: Dictionary["bespokePage"]["form"];
}

export function QuoteForm({ copy }: QuoteFormProps) {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="rounded-2xl border border-accent/25 bg-surface p-8 text-center sm:p-10">
        <CheckCircle2
          className="mx-auto h-10 w-10 text-accent"
          strokeWidth={1.5}
        />
        <h3 className="mt-4 font-serif text-2xl font-medium text-ink">
          {copy.successTitle}
        </h3>
        <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-ink-muted">
          {copy.successDescription}
        </p>
        <Button
          type="button"
          variant="secondary"
          size="sm"
          onClick={() => setSubmitted(false)}
          className="mt-6"
        >
          {copy.sendAnother}
        </Button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5 rounded-2xl border border-border bg-surface p-6 sm:p-10"
    >
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <FormInput
          id="quote-name"
          name="name"
          label={copy.nameLabel}
          placeholder={copy.namePlaceholder}
          required
        />
        <FormInput
          id="quote-email"
          name="email"
          type="email"
          label={copy.emailLabel}
          placeholder={copy.emailPlaceholder}
          required
        />
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <FormInput
          id="quote-phone"
          name="phone"
          type="tel"
          label={copy.phoneLabel}
          placeholder={copy.phonePlaceholder}
        />
        <FormSelect id="quote-type" name="projectType" label={copy.typeLabel} required>
          {copy.typeOptions.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </FormSelect>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <FormInput
          id="quote-dimensions"
          name="dimensions"
          label={copy.dimensionsLabel}
          placeholder={copy.dimensionsPlaceholder}
        />
        <FormSelect id="quote-budget" name="budget" label={copy.budgetLabel}>
          {copy.budgetOptions.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </FormSelect>
      </div>

      <FormTextarea
        id="quote-message"
        name="message"
        rows={4}
        label={copy.messageLabel}
        placeholder={copy.messagePlaceholder}
        required
      />

      <div className="flex flex-col items-start justify-between gap-4 pt-2 sm:flex-row sm:items-center">
        <p className="text-xs text-ink-muted">{copy.responseNote}</p>
        <Button type="submit" variant="primary" className="w-full sm:w-auto">
          {copy.submitCta}
          <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
        </Button>
      </div>
    </form>
  );
}
