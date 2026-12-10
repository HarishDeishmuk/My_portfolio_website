import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { Loader2, Mail, MapPin, Phone, Send } from "lucide-react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { contactSchema, type ContactInput } from "@/lib/contact";
import { submitContact } from "@/lib/contact.functions";
import { profile } from "@/lib/portfolio-data";
import { btnPrimary, Reveal, Section, SocialLinks } from "./shared";

const fieldClass =
  "h-12 rounded-xl border-input bg-background/50 text-foreground placeholder:text-muted-foreground/60 focus-visible:ring-2 focus-visible:ring-ring";

export function Contact() {
  const send = useServerFn(submitContact);
  const form = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: "", email: "", subject: "", message: "" },
  });
  const { errors } = form.formState;

  const mutation = useMutation({
    mutationFn: (values: ContactInput) => send({ data: values }),
    onSuccess: (result) => {
      if (result.ok) {
        toast.success("Message sent", { description: "Thanks for reaching out, Harish has your message." });
        form.reset();
      } else {
        toast.error("Message not sent", { description: "Something went wrong. Please try again in a moment." });
      }
    },
    onError: () =>
      toast.error("Message not sent", { description: "Something went wrong. Please try again in a moment." }),
  });

  const details = [
    { icon: Mail, label: "Email", value: profile.email, href: `mailto:${profile.email}` },
    { icon: Phone, label: "Phone", value: profile.phone, href: profile.phoneHref },
    { icon: MapPin, label: "Location", value: profile.location, href: null },
  ];

  const fields = [
    { name: "name", label: "Name", type: "text", placeholder: "Your name", autoComplete: "name" },
    { name: "email", label: "Email", type: "email", placeholder: "you@example.com", autoComplete: "email" },
    { name: "subject", label: "Subject", type: "text", placeholder: "What is this about?", autoComplete: "off" },
  ] as const;

  return (
    <Section
      id="contact"
      eyebrow="Contact"
      title="Let's build something together"
      lead="Recruiters, teams and fellow developers — I'd be glad to hear from you."
    >
      <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
        <Reveal className="space-y-4">
          {details.map((d) => {
            const inner = (
              <>
                <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-xl bg-primary/30 text-highlight">
                  <d.icon className="size-5" />
                </span>
                <span className="min-w-0">
                  <span className="block text-xs uppercase tracking-wider text-muted-foreground">{d.label}</span>
                  <span className="block break-words font-medium text-foreground">{d.value}</span>
                </span>
              </>
            );
            return d.href ? (
              <a key={d.label} href={d.href} className="glass glass-hover flex items-center gap-4 rounded-2xl p-5">
                {inner}
              </a>
            ) : (
              <div key={d.label} className="glass flex items-center gap-4 rounded-2xl p-5">
                {inner}
              </div>
            );
          })}
          <SocialLinks className="pt-2" />
        </Reveal>

        <Reveal delay={0.1}>
          <form
            noValidate
            onSubmit={form.handleSubmit((values) => mutation.mutate(values))}
            className="glass rounded-2xl p-6 sm:p-8"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              {fields.map((f) => (
                <div key={f.name} className={f.name === "subject" ? "sm:col-span-2" : undefined}>
                  <Label htmlFor={f.name} className="mb-2 block text-sm text-muted-foreground">
                    {f.label}
                  </Label>
                  <Input
                    id={f.name}
                    type={f.type}
                    placeholder={f.placeholder}
                    autoComplete={f.autoComplete}
                    aria-invalid={errors[f.name] ? true : undefined}
                    aria-describedby={errors[f.name] ? `${f.name}-error` : undefined}
                    className={fieldClass}
                    {...form.register(f.name)}
                  />
                  {errors[f.name] ? (
                    <p id={`${f.name}-error`} role="alert" className="mt-1.5 text-sm text-destructive">
                      {errors[f.name]?.message}
                    </p>
                  ) : null}
                </div>
              ))}
              <div className="sm:col-span-2">
                <Label htmlFor="message" className="mb-2 block text-sm text-muted-foreground">
                  Message
                </Label>
                <Textarea
                  id="message"
                  rows={6}
                  placeholder="Write your message…"
                  aria-invalid={errors.message ? true : undefined}
                  aria-describedby={errors.message ? "message-error" : undefined}
                  className={`${fieldClass} h-auto py-3`}
                  {...form.register("message")}
                />
                {errors.message ? (
                  <p id="message-error" role="alert" className="mt-1.5 text-sm text-destructive">
                    {errors.message.message}
                  </p>
                ) : null}
              </div>
            </div>
            <button type="submit" disabled={mutation.isPending} className={`${btnPrimary} mt-6 w-full sm:w-auto`}>
              {mutation.isPending ? <Loader2 className="size-4 animate-spin" /> : <Send className="size-4" />}
              {mutation.isPending ? "Sending…" : "Send Message"}
            </button>
          </form>
        </Reveal>
      </div>
    </Section>
  );
}
