"use server";

import { z } from "zod";
import { supabase } from "./supabase";

const contactSchema = z.object({
  website: z.string().optional(),
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Use a valid email"),
  company: z.string().optional(),
  budget: z.string().optional(),
  message: z.string().min(10, "Tell us what you want to build"),
});

export type ContactState = {
  ok: boolean;
  message: string;
};

export async function submitContact(_: ContactState, formData: FormData): Promise<ContactState> {
  const parsed = contactSchema.safeParse({
    website: formData.get("website"),
    name: formData.get("name"),
    email: formData.get("email"),
    company: formData.get("company"),
    budget: formData.get("budget"),
    message: formData.get("message"),
  });

  if (!parsed.success) {
    return {
      ok: false,
      message: parsed.error.issues[0]?.message ?? "Please check your details and try again.",
    };
  }

  if (parsed.data.website) {
    return { ok: false, message: "Bot protection triggered. Please submit again without autofill noise." };
  }

  const { website: _website, ...lead } = parsed.data;

  if (supabase) {
    await supabase.from("devanshu_os_leads").insert(lead);
  }

  // Production hook: notify Slack/Email and enrich with analytics attribution.
  console.info("New Devanshu OS inquiry", lead);

  return {
    ok: true,
    message: "Transmission received. Devanshu will reply with the next best step shortly.",
  };
}
