import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const caseSchema = z.object({
  clientId: z.string().uuid(),
  name: z.string().trim().min(1).max(100),
  phone: z.string().regex(/^[6-9]\d{9}$/).or(z.literal("")),
  identifier: z.string().trim().min(1).max(20),
  village: z.string().trim().min(1).max(100),
  income: z.string().trim().min(1).max(40),
  category: z.string().trim().min(1).max(40),
  statement: z.string().max(2000),
});

export type CaseInput = z.infer<typeof caseSchema>;

// Public: field kiosks submit without login. Idempotent on clientId so offline retries never duplicate.
export const submitCase = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) => caseSchema.parse(data))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const existing = await supabaseAdmin.from("cases").select("reference").eq("client_id", data.clientId).maybeSingle();
    if (existing.data) return { reference: existing.data.reference };
    const reference = "VQ-" + Date.now().toString(36).toUpperCase() + "-" + Math.random().toString(36).slice(2, 5).toUpperCase();
    const { error } = await supabaseAdmin.from("cases").insert({
      client_id: data.clientId,
      reference,
      citizen_name: data.name,
      phone: data.phone || null,
      identifier: data.identifier,
      village: data.village,
      income: data.income,
      category: data.category,
      statement: data.statement,
    });
    if (error) {
      console.error("submitCase failed", error);
      throw new Error("Could not save case");
    }
    return { reference };
  });
