"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, Loader2, AlertTriangle, Send } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

const industries = [
  "Steel",
  "Cement",
  "Chemical",
  "Municipal",
  "Manufacturing",
  "Healthcare",
  "Energy",
  "Infrastructure",
  "Other",
];

const wasteCategories = [
  "Municipal Solid Waste",
  "Industrial Waste",
  "Medical Waste",
  "Plastic Waste",
  "Agricultural Waste",
  "Oil Sludge",
  "Hazardous Waste",
  "Mixed Waste",
  "Other",
];

const projectTypes = [
  "Waste-to-Energy",
  "Waste-to-Hydrogen",
  "Waste Processing",
  "Syngas Generation",
  "Industrial Gasification",
  "Other",
];

type Fields = {
  fullName: string;
  company: string;
  email: string;
  phone: string;
  country: string;
  industry: string;
  wasteCategory: string;
  quantity: string;
  location: string;
  projectType: string;
  message: string;
};

const initial: Fields = {
  fullName: "",
  company: "",
  email: "",
  phone: "",
  country: "",
  industry: "",
  wasteCategory: "",
  quantity: "",
  location: "",
  projectType: "",
  message: "",
};

type Errors = Partial<Record<keyof Fields, string>>;

function validate(values: Fields): Errors {
  const errors: Errors = {};
  if (!values.fullName.trim()) errors.fullName = "Please enter your full name.";
  if (!values.company.trim()) errors.company = "Please enter your company name.";
  if (!values.email.trim()) errors.email = "Please enter your business email.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email)) errors.email = "Please enter a valid email address.";
  if (values.phone.trim() && !/^[+\d][\d\s()-]{6,}$/.test(values.phone.trim()))
    errors.phone = "Please enter a valid phone number.";
  if (!values.industry) errors.industry = "Please select an industry.";
  if (!values.wasteCategory) errors.wasteCategory = "Please select a waste category.";
  if (!values.projectType) errors.projectType = "Please select a project type.";
  if (!values.message.trim()) errors.message = "Please describe your requirement.";
  return errors;
}

const labelClass = "mb-1.5 block text-[13px] font-semibold text-navy";
const fieldClass =
  "w-full rounded-md border border-line bg-white px-3.5 py-2.5 text-sm text-ink outline-none transition-colors placeholder:text-muted/70 focus:border-green focus:ring-2 focus:ring-green/20";

export function EnquiryForm({ id }: { id?: string }) {
  const [values, setValues] = useState<Fields>(initial);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error" | "unconfigured">("idle");
  const [notice, setNotice] = useState("");

  const update = (key: keyof Fields) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setValues((v) => ({ ...v, [key]: e.target.value }));
    setErrors((prev) => (prev[key] ? { ...prev, [key]: undefined } : prev));
  };

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      const firstKey = Object.keys(nextErrors)[0];
      document.getElementById(`enquiry-${firstKey}`)?.focus();
      return;
    }

    setStatus("submitting");
    setNotice("");
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      if (res.status === 503) {
        setStatus("unconfigured");
        setNotice(
          "The enquiry backend is not configured yet. Please set the enquiry destination in your environment variables, then resubmit.",
        );
        return;
      }
      if (!res.ok) throw new Error("Request failed");
      setStatus("success");
      setValues(initial);
    } catch {
      setStatus("error");
      setNotice("Something went wrong while sending your enquiry. Please try again or contact us directly.");
    }
  }

  if (status === "success") {
    return (
      <div id={id} className="rounded-xl border border-green/30 bg-green-light/60 p-8 text-center">
        <CheckCircle2 className="mx-auto size-12 text-green" aria-hidden />
        <h3 className="mt-4 text-xl font-bold text-navy">Thank you — your enquiry has been submitted.</h3>
        <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-muted">
          Our team will review your waste-stream and project details and respond to discuss the next steps.
        </p>
        <Button className="mt-6" variant="outline" onClick={() => setStatus("idle")}>
          Submit another enquiry
        </Button>
      </div>
    );
  }

  return (
    <form id={id} onSubmit={onSubmit} noValidate className="rounded-xl border border-line bg-white p-6 shadow-sm sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="fullName" label="Full Name" error={errors.fullName}>
          <input id="enquiry-fullName" className={fieldClass} value={values.fullName} onChange={update("fullName")} placeholder="Your name" autoComplete="name" />
        </Field>
        <Field id="company" label="Company Name" error={errors.company}>
          <input id="enquiry-company" className={fieldClass} value={values.company} onChange={update("company")} placeholder="Company" autoComplete="organization" />
        </Field>
        <Field id="email" label="Business Email" error={errors.email}>
          <input id="enquiry-email" type="email" className={fieldClass} value={values.email} onChange={update("email")} placeholder="you@company.com" autoComplete="email" />
        </Field>
        <Field id="phone" label="Phone Number" error={errors.phone} optional>
          <input id="enquiry-phone" type="tel" className={fieldClass} value={values.phone} onChange={update("phone")} placeholder="+91 ..." autoComplete="tel" />
        </Field>
        <Field id="country" label="Country" optional>
          <input id="enquiry-country" className={fieldClass} value={values.country} onChange={update("country")} placeholder="Country" autoComplete="country-name" />
        </Field>
        <Field id="location" label="Project Location" optional>
          <input id="enquiry-location" className={fieldClass} value={values.location} onChange={update("location")} placeholder="City / State" />
        </Field>
        <Field id="industry" label="Industry" error={errors.industry}>
          <select id="enquiry-industry" className={fieldClass} value={values.industry} onChange={update("industry")}>
            <option value="">Select industry</option>
            {industries.map((o) => (
              <option key={o} value={o}>
                {o}
              </option>
            ))}
          </select>
        </Field>
        <Field id="wasteCategory" label="Waste Category" error={errors.wasteCategory}>
          <select id="enquiry-wasteCategory" className={fieldClass} value={values.wasteCategory} onChange={update("wasteCategory")}>
            <option value="">Select waste category</option>
            {wasteCategories.map((o) => (
              <option key={o} value={o}>
                {o}
              </option>
            ))}
          </select>
        </Field>
        <Field id="quantity" label="Estimated Waste Quantity" optional>
          <input id="enquiry-quantity" className={fieldClass} value={values.quantity} onChange={update("quantity")} placeholder="e.g. 100 TPD" />
        </Field>
        <Field id="projectType" label="Project Type" error={errors.projectType}>
          <select id="enquiry-projectType" className={fieldClass} value={values.projectType} onChange={update("projectType")}>
            <option value="">Select project type</option>
            {projectTypes.map((o) => (
              <option key={o} value={o}>
                {o}
              </option>
            ))}
          </select>
        </Field>
        <div className="sm:col-span-2">
          <Field id="message" label="Message" error={errors.message}>
            <textarea
              id="enquiry-message"
              rows={5}
              className={cn(fieldClass, "resize-y")}
              value={values.message}
              onChange={update("message")}
              placeholder="Describe your waste stream, project requirements and objectives."
            />
          </Field>
        </div>
      </div>

      {notice && (
        <div
          role="alert"
          className={cn(
            "mt-5 flex items-start gap-3 rounded-md border p-4 text-[13px] leading-relaxed",
            status === "unconfigured"
              ? "border-amber-300 bg-amber-50 text-amber-900"
              : "border-red-300 bg-red-50 text-red-800",
          )}
        >
          <AlertTriangle className="mt-0.5 size-4 shrink-0" aria-hidden />
          <span>{notice}</span>
        </div>
      )}

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <p className="max-w-sm text-[12px] leading-relaxed text-muted">
          Submitting this form sends your details to our team. Fields marked optional can be left blank.
        </p>
        <Button type="submit" size="lg" disabled={status === "submitting"}>
          {status === "submitting" ? (
            <>
              <Loader2 className="size-4 animate-spin" aria-hidden /> Sending…
            </>
          ) : (
            <>
              Submit Enquiry <Send className="size-4" aria-hidden />
            </>
          )}
        </Button>
      </div>
    </form>
  );
}

function Field({
  id,
  label,
  error,
  optional,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  optional?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={`enquiry-${id}`} className={labelClass}>
        {label}
        {optional && <span className="ml-1 font-normal text-muted">(optional)</span>}
      </label>
      {children}
      {error && (
        <p id={`enquiry-${id}-error`} className="mt-1.5 text-[12px] font-medium text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}
