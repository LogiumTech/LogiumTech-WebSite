"use client";

import { useActionState, useEffect, useRef, useState, useTransition, type FormEvent } from "react";
import { sendContact } from "@/app/[locale]/contato/actions";
import {
  contactSchema,
  projectTypes,
  sourceOptions,
  whenOptions,
  type ContactFields,
  type ContactState,
} from "@/app/[locale]/contato/schema";
import { useT } from "@/lib/i18n-client";
import { cn } from "@/lib/cn";

const fieldClass =
  "min-h-12 w-full rounded-[10px] border border-line2 bg-bg px-3.5 font-sans text-base text-ink placeholder:text-mut aria-[invalid=true]:border-err";
const labelClass = "text-sm font-semibold text-ink2";

export function ContactForm() {
  const t = useT("contact.form");
  const [state, formAction] = useActionState<ContactState, FormData>(sendContact, { status: "idle" });
  const [pending, startTransition] = useTransition();
  const [clientErrors, setClientErrors] = useState<ContactFields[] | null>(null);
  const formRef = useRef<HTMLFormElement>(null);

  const errors: ContactFields[] = clientErrors ?? (state.status === "invalid" ? state.fields : []);
  const hasError = (f: ContactFields) => errors.includes(f);

  useEffect(() => {
    if (state.status === "success") formRef.current?.reset();
  }, [state]);

  const focusFirstError = (fields: ContactFields[]) => {
    const first = fields[0];
    if (first) formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
  };

  useEffect(() => {
    if (state.status === "invalid") focusFirstError(state.fields);
  }, [state]);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const parsed = contactSchema.safeParse(Object.fromEntries(formData));
    if (!parsed.success) {
      const fields = Array.from(
        new Set(
          parsed.error.issues
            .map((i) => i.path[0])
            .filter((p): p is ContactFields => p === "name" || p === "email" || p === "message"),
        ),
      );
      if (fields.length) {
        setClientErrors(fields);
        focusFirstError(fields);
        return;
      }
    }
    setClientErrors(null);
    // Chamado dentro de uma transição (e não via action do <form>) para o React não limpar os campos.
    startTransition(() => formAction(formData));
  };

  const describedBy = (f: ContactFields) => (hasError(f) ? `${f}-error` : undefined);
  const errorText = (f: ContactFields) =>
    hasError(f) ? (
      <p id={`${f}-error`} className="m-0 text-sm text-err">
        {t(`errors.${f}`)}
      </p>
    ) : null;

  let statusMessage: { text: string; tone: "ok" | "err" } | null = null;
  if (!pending && !clientErrors) {
    if (state.status === "success") statusMessage = { text: t("success"), tone: "ok" };
    else if (state.status === "error") statusMessage = { text: t("error"), tone: "err" };
  }
  if (!pending && errors.length) statusMessage = { text: t("invalid"), tone: "err" };

  return (
    <form
      ref={formRef}
      noValidate
      onSubmit={onSubmit}
      className="flex min-w-0 flex-col gap-6 rounded-[14px] border border-line bg-bg p-8"
    >
      <input type="hidden" name="locale" value={t.locale} />

      <fieldset className="m-0 flex flex-col gap-3 border-0 p-0">
        <legend className="pb-3 text-sm font-semibold text-ink2">{t("type.legend")}</legend>
        <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
          {projectTypes.map((type) => (
            <label
              key={type}
              className="flex min-h-11 cursor-pointer items-start gap-3 rounded-[10px] border border-line2 p-4 has-[:focus-visible]:outline-3 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-[var(--focus)]"
            >
              <input
                type="radio"
                name="type"
                value={type}
                defaultChecked={type === "landing-page"}
                className="ml-[5px] mr-[3px] mt-[3px] size-[18px] shrink-0 accent-primary focus-visible:outline-none"
              />
              <span className="flex flex-col gap-1">
                <span className="text-[15px] font-semibold text-heading">{t(`type.options.${type}.title`)}</span>
                <span className="text-[13px] leading-[1.5] text-mut">{t(`type.options.${type}.text`)}</span>
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="ct-name" className={labelClass}>
            {t("name.label")}
          </label>
          <input
            id="ct-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            aria-required="true"
            placeholder={t("name.placeholder")}
            aria-invalid={hasError("name")}
            aria-describedby={describedBy("name")}
            className={fieldClass}
          />
          {errorText("name")}
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="ct-email" className={labelClass}>
            {t("email.label")}
          </label>
          <input
            id="ct-email"
            name="email"
            type="email"
            autoComplete="email"
            inputMode="email"
            required
            aria-required="true"
            placeholder={t("email.placeholder")}
            aria-invalid={hasError("email")}
            aria-describedby={describedBy("email")}
            className={fieldClass}
          />
          {errorText("email")}
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="ct-company" className={labelClass}>
            {t("company.label")} <span className="font-normal text-mut">{t("optional")}</span>
          </label>
          <input
            id="ct-company"
            name="company"
            type="text"
            autoComplete="organization"
            placeholder={t("company.placeholder")}
            className={fieldClass}
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="ct-whatsapp" className={labelClass}>
            {t("whatsapp.label")} <span className="font-normal text-mut">{t("optional")}</span>
          </label>
          <input
            id="ct-whatsapp"
            name="whatsapp"
            type="tel"
            autoComplete="tel"
            placeholder={t("whatsapp.placeholder")}
            className={fieldClass}
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="ct-when" className={labelClass}>
            {t("when.label")}
          </label>
          <select id="ct-when" name="when" defaultValue={whenOptions[0]} className={fieldClass}>
            {whenOptions.map((o) => (
              <option key={o} value={o}>
                {t(`when.options.${o}`)}
              </option>
            ))}
          </select>
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="ct-source" className={labelClass}>
            {t("source.label")}
          </label>
          <select id="ct-source" name="source" defaultValue={sourceOptions[0]} className={fieldClass}>
            {sourceOptions.map((o) => (
              <option key={o} value={o}>
                {t(`source.options.${o}`)}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="ct-message" className={labelClass}>
          {t("message.label")}
        </label>
        <textarea
          id="ct-message"
          name="message"
          rows={5}
          required
          aria-required="true"
          placeholder={t("message.placeholder")}
          aria-invalid={hasError("message")}
          aria-describedby={describedBy("message")}
          className={cn(fieldClass, "resize-y py-3")}
        />
        {errorText("message")}
      </div>

      {/* Honeypot anti-spam: escondido de pessoas e de leitores de tela. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="ct-website">{t("honeypot")}</label>
        <input id="ct-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4">
        <p className="m-0 max-w-[380px] text-[13px] leading-[1.5] text-mut">{t("privacy")}</p>
        <button
          type="submit"
          disabled={pending}
          aria-disabled={pending}
          className="min-h-12 cursor-pointer rounded-[10px] border-0 bg-primary px-7 font-sans text-base font-semibold text-white transition-[background-color,transform] duration-200 ease-out hover:bg-primary-hover motion-safe:hover:-translate-y-px motion-safe:active:translate-y-0 motion-safe:active:scale-[0.98] disabled:cursor-wait disabled:opacity-80"
        >
          {pending ? t("sending") : t("submit")}
        </button>
      </div>

      <div aria-live="polite" role="status" className="empty:hidden">
        {statusMessage ? (
          <p
            className={cn(
              "m-0 rounded-[10px] border px-4 py-3 text-[15px] font-semibold",
              statusMessage.tone === "ok" ? "border-ok text-ok" : "border-err text-err",
            )}
          >
            {statusMessage.text}
          </p>
        ) : null}
      </div>
    </form>
  );
}
