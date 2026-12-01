import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useMutation } from "@tanstack/react-query";
import { submitInquiry } from "@workspace/api-client-react";
import { NETLIFY_FORM_NAME, submitNetlifyInquiry } from "@/lib/netlify-inquiry";
import { ArrowRight, CheckCircle2, AlertTriangle, Loader2, Phone } from "lucide-react";
import { SERVICE_OPTIONS, PHONE, PHONE_HREF, type ServiceKey } from "@/lib/site";

const schema = z.object({
  name: z.string().trim().min(2, "Please enter your name (at least 2 characters).").max(120),
  email: z.string().trim().email("Please enter a valid email address.").max(254),
  phone: z.string().trim().max(40).optional(),
  service: z.enum(SERVICE_OPTIONS as [ServiceKey, ...ServiceKey[]]),
  message: z.string().trim().min(5, "Tell us a little about your project (at least 5 characters).").max(5000),
  website: z.string().max(200).optional(),
});
type Values = z.infer<typeof schema>;

type Props = {
  defaultService?: ServiceKey;
  variant?: "light" | "dark";
  compact?: boolean;
  idPrefix?: string;
  heading?: string;
  sub?: string;
};

export function InquiryForm({ defaultService = "General Inquiry", variant = "light", compact = false, idPrefix = "inq", heading, sub }: Props) {
  const isNetlify = import.meta.env.MODE === "netlify";
  const mutation = useMutation({
    mutationFn: (data: Values): Promise<{ reference?: string; message: string }> =>
      isNetlify
        ? submitNetlifyInquiry(data, import.meta.env.BASE_URL)
        : submitInquiry(data),
    retry: false,
  });
  const [receipt, setReceipt] = useState<{ reference?: string; message: string } | null>(null);
  const [error, setError] = useState<string | null>(null);
  const form = useForm<Values>({
    resolver: zodResolver(schema),
    defaultValues: { name: "", email: "", phone: "", service: defaultService, message: "", website: "" },
  });
  const { register, handleSubmit, formState: { errors } } = form;
  const dark = variant === "dark";

  const onSubmit = async (v: Values) => {
    setError(null);
    try {
      const res = await mutation.mutateAsync({
          name: v.name,
          email: v.email,
          phone: v.phone ? v.phone : undefined,
          service: v.service,
          message: v.message,
          website: v.website ? v.website : undefined,
      });
      setReceipt(res);
      form.reset({ name: "", email: "", phone: "", service: defaultService, message: "", website: "" });
    } catch (e) {
      const msg = e instanceof Error ? e.message : "";
      setError(msg && msg.length < 200 ? msg : "We couldn't save your enquiry just now.");
    }
  };

  const field = `w-full px-3.5 py-3 text-[15px] outline-none transition-colors border ${
    dark
      ? "bg-white/5 border-white/20 text-white placeholder:text-white/45 focus:border-[#FD5521] focus:bg-white/10"
      : "bg-white border-[hsl(var(--input))] text-[#092E4C] placeholder:text-slate-400 focus:border-[#FD5521]"
  }`;
  const label = `block mb-1.5 font-nav text-[11px] uppercase tracking-[0.18em] ${dark ? "text-white/70" : "text-[#2B5672]"}`;
  const err = "mt-1 text-[13px] text-[#FD5521] font-normal";

  if (receipt) {
    return (
      <div role="status" aria-live="polite" data-testid="status-inquiry-success" className={`p-7 ${dark ? "bg-white/5 border border-white/15 text-white" : "bg-white border border-[hsl(var(--border))] text-[#092E4C]"}`}>
        <CheckCircle2 className="h-9 w-9 text-[#FD5521]" aria-hidden />
        <h3 className="mt-4 text-2xl font-bold">{isNetlify ? "Thank you for your enquiry." : "Enquiry saved."}</h3>
        <p className={`mt-2 ${dark ? "text-white/75" : "text-slate-600"}`}>{receipt.message}</p>
        {receipt.reference && <div className={`mt-5 inline-block px-4 py-3 border-l-4 border-[#FD5521] ${dark ? "bg-white/10" : "bg-[#F7F7F7]"}`}>
          <div className="font-nav text-[11px] uppercase tracking-[0.2em] opacity-70">Your reference</div>
          <div className="font-display text-xl font-bold tracking-wide" data-testid="text-inquiry-reference">{receipt.reference}</div>
        </div>}
        <p className={`mt-5 text-sm ${dark ? "text-white/65" : "text-slate-500"}`}>
          Need us sooner? Call <a className="underline text-[#FD5521]" href={PHONE_HREF}>{PHONE}</a>.
        </p>
        <button type="button" onClick={() => setReceipt(null)} className={`mt-5 text-sm underline ${dark ? "text-white" : "text-[#2B5672]"}`} data-testid="button-inquiry-another">
          Send another enquiry
        </button>
      </div>
    );
  }

  return (
    <form name={NETLIFY_FORM_NAME} method="POST" data-netlify={isNetlify ? "true" : undefined} data-netlify-honeypot={isNetlify ? "website" : undefined} onSubmit={handleSubmit(onSubmit)} noValidate className={dark ? "text-white" : "text-[#092E4C]"} aria-busy={mutation.isPending} data-testid={`form-${idPrefix}`}>
      <input type="hidden" name="form-name" value={NETLIFY_FORM_NAME} />
      {heading && <h3 className="text-2xl font-bold leading-tight">{heading}</h3>}
      {sub && <p className={`mt-1.5 mb-5 text-[15px] ${dark ? "text-white/70" : "text-slate-600"}`}>{sub}</p>}
      <div className={`grid gap-4 ${compact ? "grid-cols-1 sm:grid-cols-2" : "grid-cols-1 sm:grid-cols-2"}`}>
        <div>
          <label htmlFor={`${idPrefix}-name`} className={label}>Name *</label>
          <input id={`${idPrefix}-name`} autoComplete="name" className={field} aria-invalid={!!errors.name} aria-describedby={errors.name ? `${idPrefix}-name-err` : undefined} {...register("name")} data-testid="input-name" />
          {errors.name && <p id={`${idPrefix}-name-err`} className={err}>{errors.name.message}</p>}
        </div>
        <div>
          <label htmlFor={`${idPrefix}-email`} className={label}>Email *</label>
          <input id={`${idPrefix}-email`} type="email" autoComplete="email" className={field} aria-invalid={!!errors.email} aria-describedby={errors.email ? `${idPrefix}-email-err` : undefined} {...register("email")} data-testid="input-email" />
          {errors.email && <p id={`${idPrefix}-email-err`} className={err}>{errors.email.message}</p>}
        </div>
        <div>
          <label htmlFor={`${idPrefix}-phone`} className={label}>Phone (optional)</label>
          <input id={`${idPrefix}-phone`} type="tel" autoComplete="tel" className={field} {...register("phone")} data-testid="input-phone" />
        </div>
        <div>
          <label htmlFor={`${idPrefix}-service`} className={label}>Service *</label>
          <select id={`${idPrefix}-service`} className={`${field} appearance-none`} {...register("service")} data-testid="select-service">
            {SERVICE_OPTIONS.map((s) => (
              <option key={s} value={s} className="text-[#092E4C]">{s}</option>
            ))}
          </select>
        </div>
        <div className="sm:col-span-2">
          <label htmlFor={`${idPrefix}-message`} className={label}>Project details *</label>
          <textarea id={`${idPrefix}-message`} rows={compact ? 3 : 5} placeholder="Location, timeline, scope — whatever you know so far." className={`${field} resize-y`} aria-invalid={!!errors.message} aria-describedby={errors.message ? `${idPrefix}-message-err` : undefined} {...register("message")} data-testid="input-message" />
          {errors.message && <p id={`${idPrefix}-message-err`} className={err}>{errors.message.message}</p>}
        </div>
        <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
          <label htmlFor={`${idPrefix}-website`}>Website</label>
          <input id={`${idPrefix}-website`} tabIndex={-1} autoComplete="off" {...register("website")} />
        </div>
      </div>

      {error && (
        <div role="alert" className={`mt-4 flex gap-3 p-3.5 text-sm border-l-4 border-[#FD5521] ${dark ? "bg-white/10" : "bg-[#FD5521]/8"}`} data-testid="status-inquiry-error">
          <AlertTriangle className="h-5 w-5 shrink-0 text-[#FD5521]" aria-hidden />
          <div>
            <strong className="font-bold">Your enquiry wasn't sent.</strong> {error} Please try again, or call <a href={PHONE_HREF} className="underline">{PHONE}</a>.
          </div>
        </div>
      )}

      <div className="mt-5 flex flex-col sm:flex-row sm:items-center gap-4">
        <button type="submit" disabled={mutation.isPending} className="btn-accent justify-center disabled:opacity-70 disabled:translate-y-0" data-testid="button-submit-inquiry">
          {mutation.isPending ? (<><Loader2 className="h-4 w-4 animate-spin" aria-hidden /> Sending…</>) : (<>Request a Quote <ArrowRight className="h-4 w-4" aria-hidden /></>)}
        </button>
        <a href={PHONE_HREF} className={`inline-flex items-center gap-2 text-sm ${dark ? "text-white/75 hover:text-white" : "text-[#2B5672] hover:text-[#092E4C]"}`} data-testid="link-form-phone">
          <Phone className="h-4 w-4" aria-hidden /> Or call {PHONE}
        </a>
      </div>
      <p className={`mt-3 text-xs ${dark ? "text-white/50" : "text-slate-500"}`}>Free estimate. No obligation. Your details are only used to respond to your enquiry.</p>
    </form>
  );
}
