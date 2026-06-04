"use client";

import { useActionState } from "react";
import { useForm } from "react-hook-form";
import { submitContact, type ContactState } from "../lib/actions";

const initialState: ContactState = { ok: false, message: "" };

type ContactFields = {
  name: string;
  email: string;
  company?: string;
  budget?: string;
  message: string;
};

export function ContactForm() {
  const [state, formAction, pending] = useActionState(submitContact, initialState);
  const { register } = useForm<ContactFields>({ mode: "onBlur" });

  return (
    <form action={formAction} className="glass-panel grid gap-4 rounded-3xl p-6 md:p-8">
      <input name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      <div className="grid gap-4 md:grid-cols-2">
        <label className="grid gap-2 text-sm text-white/70">
          Name
          <input {...register("name", { required: true, minLength: 2 })} name="name" required className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none transition focus:border-electric" placeholder="Your name" />
        </label>
        <label className="grid gap-2 text-sm text-white/70">
          Email
          <input {...register("email", { required: true })} name="email" type="email" required className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none transition focus:border-electric" placeholder="you@company.com" />
        </label>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <label className="grid gap-2 text-sm text-white/70">
          Company
          <input {...register("company")} name="company" className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none transition focus:border-electric" placeholder="Brand / startup" />
        </label>
        <label className="grid gap-2 text-sm text-white/70">
          Budget Range
          <select {...register("budget")} name="budget" className="rounded-2xl border border-white/10 bg-[#10101a] px-4 py-3 text-white outline-none transition focus:border-electric">
            <option>Exploring</option>
            <option>₹50k - ₹1L</option>
            <option>₹1L - ₹3L</option>
            <option>₹3L+</option>
          </select>
        </label>
      </div>
      <label className="grid gap-2 text-sm text-white/70">
        Project Brief
        <textarea {...register("message", { required: true, minLength: 10 })} name="message" required rows={5} className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none transition focus:border-electric" placeholder="Tell me about the AI system, automation, website, or growth engine you want to build." />
      </label>
      <button disabled={pending} className="rounded-2xl bg-electric px-6 py-4 font-semibold text-black shadow-glow transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60">
        {pending ? "Sending..." : "Request Discovery Call"}
      </button>
      {state.message ? <p className={state.ok ? "text-sm text-electric" : "text-sm text-red-300"}>{state.message}</p> : null}
    </form>
  );
}
