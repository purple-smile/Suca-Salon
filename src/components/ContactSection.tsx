import { FormEvent, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  ExternalLink,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { BUSINESS_INFO, buildWhatsAppUrl } from '../data/business';

interface FormValues {
  name: string;
  phone: string;
  message: string;
}

interface FormErrors {
  name?: string;
  phone?: string;
  message?: string;
}

function buildMapsEmbedUrl(apiKey: string): string {
  const params = new URLSearchParams({
    key: apiKey,
    q: BUSINESS_INFO.mapQuery,
    zoom: '16',
    language: 'en',
    region: 'NG',
    solution_id: 'gmp_mcp_codeassist_v1_aistudio',
  });
  return `https://www.google.com/maps/embed/v1/place?${params.toString()}`;
}

export function ContactSection() {
  const [values, setValues] = useState<FormValues>({
    name: '',
    phone: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedEnquiry, setSubmittedEnquiry] = useState<FormValues | null>(null);

  const mapsApiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;
  const externalMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    BUSINESS_INFO.mapQuery
  )}`;
  const defaultWhatsAppHref = buildWhatsAppUrl();

  function validate(form: FormValues): FormErrors {
    const nextErrors: FormErrors = {};
    const trimmedName = form.name.trim();
    const trimmedPhone = form.phone.trim();
    const trimmedMessage = form.message.trim();

    if (trimmedName.length < 2) {
      nextErrors.name = 'Please enter your full name (at least 2 characters).';
    }

    const digitsOnly = trimmedPhone.replace(/\D/g, '');
    if (!trimmedPhone) {
      nextErrors.phone = 'Please enter your phone or WhatsApp number.';
    } else if (digitsOnly.length < 7 || digitsOnly.length > 15) {
      nextErrors.phone = 'Please enter a valid phone number (7 to 15 digits).';
    }

    if (trimmedMessage.length < 10) {
      nextErrors.message =
        'Please share a brief note about the service you need (at least 10 characters).';
    }

    return nextErrors;
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const validationErrors = validate(values);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setSubmittedEnquiry(null);
      return;
    }

    setSubmittedEnquiry({
      name: values.name.trim(),
      phone: values.phone.trim(),
      message: values.message.trim(),
    });
  }

  function handleReset() {
    setValues({ name: '', phone: '', message: '' });
    setErrors({});
    setSubmittedEnquiry(null);
  }

  const submittedWhatsAppHref = submittedEnquiry
    ? buildWhatsAppUrl(
        `Hello Suca Exclusive! My name is ${submittedEnquiry.name} (${submittedEnquiry.phone}). ${submittedEnquiry.message}`
      )
    : defaultWhatsAppHref;

  return (
    <section id="contact" className="bg-[#FFFFFF] text-[#171717] py-20 sm:py-28 lg:py-32">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Section Heading */}
        <div className="max-w-2xl mb-14">
          <div className="flex items-center gap-4 mb-4">
            <span className="h-px w-8 bg-[#C5A46D]" aria-hidden="true" />
            <p className="text-xs tracking-[0.16em] uppercase text-[#777777] font-medium">
              Contact &amp; Location
            </p>
          </div>
          <h2 className="font-editorial text-3xl sm:text-4xl lg:text-[3.1rem] font-medium leading-[1.12] text-[#171717]">
            Visit Us or Send an Enquiry.
          </h2>
          <p className="mt-4 text-[15px] sm:text-base leading-relaxed text-[#5E5A54]">
            Reach out directly by phone or WhatsApp, or stop by our location on
            Nnebisi Road in Asaba.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left Column: Business Details + Embedded Google Map */}
          <div className="lg:col-span-6 space-y-8">
            <div className="bg-[#F7F3EC] p-7 sm:p-9 border border-[#171717]/8">
              <h3 className="font-editorial text-2xl sm:text-[1.7rem] font-medium text-[#171717] leading-snug">
                {BUSINESS_INFO.fullName}
              </h3>

              <div className="mt-6 space-y-5 border-t border-[#171717]/10 pt-6">
                <div className="flex items-start gap-4">
                  <MapPin
                    className="w-5 h-5 text-[#C5A46D] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs tracking-[0.12em] uppercase text-[#777777]">
                      Address
                    </p>
                    <p className="mt-1 text-[15px] leading-relaxed text-[#171717]">
                      {BUSINESS_INFO.address}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Phone
                    className="w-5 h-5 text-[#C5A46D] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs tracking-[0.12em] uppercase text-[#777777]">
                      Phone &amp; WhatsApp
                    </p>
                    <a
                      href={BUSINESS_INFO.phoneHref}
                      className="mt-1 inline-block text-base font-medium text-[#171717] hover:text-[#A6854E] transition-colors tabular-nums"
                    >
                      {BUSINESS_INFO.phoneDisplay}
                    </a>
                  </div>
                </div>
              </div>

              {/* Direct Call & WhatsApp Actions */}
              <div className="mt-8 flex flex-col sm:flex-row gap-3.5">
                <a
                  href={defaultWhatsAppHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2.5 px-5 py-3.5 text-xs font-medium tracking-[0.14em] uppercase bg-[#171717] text-white hover:bg-[#2C2C2C] transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A46D]"
                >
                  <MessageCircle className="w-4 h-4 text-[#C5A46D]" aria-hidden="true" />
                  <span>Chat on WhatsApp</span>
                </a>

                <a
                  href={BUSINESS_INFO.phoneHref}
                  className="inline-flex flex-1 items-center justify-center gap-2.5 px-5 py-3.5 text-xs font-medium tracking-[0.14em] uppercase border border-[#171717]/25 text-[#171717] hover:border-[#C5A46D] hover:text-[#A6854E] transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A46D]"
                >
                  <Phone className="w-4 h-4 text-[#C5A46D]" aria-hidden="true" />
                  <span>Call Now</span>
                </a>
              </div>
            </div>

            {/* Interactive Google Maps Embed */}
            <div className="border border-[#171717]/12 bg-[#F7F3EC]">
              {mapsApiKey ? (
                <iframe
                  title="Suca Exclusive Unisex Salon & Laundry Services Location Map"
                  src={buildMapsEmbedUrl(mapsApiKey)}
                  width="600"
                  height="380"
                  loading="lazy"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                  className="w-full h-[320px] sm:h-[380px] min-h-[260px] border-0 block"
                />
              ) : (
                <div className="h-[320px] sm:h-[380px] flex flex-col items-center justify-center p-8 text-center">
                  <MapPin className="w-7 h-7 text-[#C5A46D] mb-3" aria-hidden="true" />
                  <p className="font-editorial text-2xl text-[#171717]">
                    331 Nnebisi Road, Umuagu, Asaba
                  </p>
                  <p className="mt-2 text-sm text-[#5E5A54] max-w-sm">
                    Interactive map requires a configured Google Maps API key.
                    You can still open the business location directly in Google
                    Maps.
                  </p>
                </div>
              )}

              <div className="px-5 py-3.5 bg-[#FFFFFF] border-t border-[#171717]/10 flex items-center justify-between gap-4">
                <span className="text-xs text-[#5E5A54] truncate">
                  331 Nnebisi Road, Umuagu, Asaba
                </span>
                <a
                  href={externalMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-medium tracking-[0.1em] uppercase text-[#171717] hover:text-[#A6854E] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Open in Maps</span>
                  <ExternalLink className="w-3.5 h-3.5 text-[#C5A46D]" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Validated Enquiry Form */}
          <div className="lg:col-span-6 bg-[#F7F3EC] p-7 sm:p-10 border border-[#171717]/8">
            <h3 className="font-editorial text-2xl sm:text-3xl font-medium text-[#171717]">
              Send an Enquiry
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#5E5A54]">
              Complete the details below to prepare your salon or laundry enquiry.
            </p>

            {submittedEnquiry ? (
              <div
                role="status"
                aria-live="polite"
                className="mt-8 bg-[#FFFFFF] border border-[#C5A46D]/60 p-6 sm:p-7 space-y-5"
              >
                <div className="flex items-start gap-3.5">
                  <CheckCircle2
                    className="w-5 h-5 text-[#A6854E] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <h4 className="font-editorial text-2xl font-medium text-[#171717]">
                      Enquiry Ready to Send
                    </h4>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#5E5A54]">
                      Thank you, <span className="font-medium text-[#171717]">{submittedEnquiry.name}</span>.
                      Because this website preview does not have a backend email
                      server connected yet, your form was not emailed
                      automatically. To deliver your enquiry directly to Suca
                      Exclusive right now, send it via WhatsApp below.
                    </p>
                  </div>
                </div>

                <div className="bg-[#F7F3EC] p-4 text-xs sm:text-sm space-y-1.5 text-[#4A4743]">
                  <p>
                    <span className="text-[#777777]">Name:</span> {submittedEnquiry.name}
                  </p>
                  <p className="tabular-nums">
                    <span className="text-[#777777]">Phone:</span> {submittedEnquiry.phone}
                  </p>
                  <p>
                    <span className="text-[#777777]">Message:</span> {submittedEnquiry.message}
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 pt-1">
                  <a
                    href={submittedWhatsAppHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-2 px-5 py-3.5 text-xs font-medium tracking-[0.14em] uppercase bg-[#C5A46D] text-[#171717] hover:bg-[#DEC394] transition-colors whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                    <span>Send via WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center justify-center px-5 py-3.5 text-xs font-medium tracking-[0.14em] uppercase border border-[#171717]/20 text-[#171717] hover:border-[#171717] transition-colors whitespace-nowrap cursor-pointer"
                  >
                    New Enquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-6">
                <div>
                  <label
                    htmlFor="enquiry-name"
                    className="block text-xs font-medium tracking-[0.12em] uppercase text-[#171717] mb-2"
                  >
                    Full Name
                  </label>
                  <input
                    id="enquiry-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={values.name}
                    onChange={(event) => {
                      setValues((prev) => ({ ...prev, name: event.target.value }));
                      if (errors.name) {
                        setErrors((prev) => ({ ...prev, name: undefined }));
                      }
                    }}
                    placeholder="Enter your full name"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'enquiry-name-error' : undefined}
                    className={`w-full bg-[#FFFFFF] px-4 py-3.5 text-sm text-[#171717] placeholder:text-[#777777]/70 border transition-colors focus:outline-none ${
                      errors.name
                        ? 'border-red-700 focus:border-red-700'
                        : 'border-[#171717]/15 focus:border-[#C5A46D]'
                    }`}
                  />
                  {errors.name && (
                    <p
                      id="enquiry-name-error"
                      role="alert"
                      className="mt-2 flex items-center gap-1.5 text-xs text-red-700"
                    >
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.name}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="enquiry-phone"
                    className="block text-xs font-medium tracking-[0.12em] uppercase text-[#171717] mb-2"
                  >
                    Phone Number
                  </label>
                  <input
                    id="enquiry-phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    value={values.phone}
                    onChange={(event) => {
                      setValues((prev) => ({ ...prev, phone: event.target.value }));
                      if (errors.phone) {
                        setErrors((prev) => ({ ...prev, phone: undefined }));
                      }
                    }}
                    placeholder="+234 ..."
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={errors.phone ? 'enquiry-phone-error' : undefined}
                    className={`w-full bg-[#FFFFFF] px-4 py-3.5 text-sm text-[#171717] placeholder:text-[#777777]/70 border transition-colors focus:outline-none tabular-nums ${
                      errors.phone
                        ? 'border-red-700 focus:border-red-700'
                        : 'border-[#171717]/15 focus:border-[#C5A46D]'
                    }`}
                  />
                  {errors.phone && (
                    <p
                      id="enquiry-phone-error"
                      role="alert"
                      className="mt-2 flex items-center gap-1.5 text-xs text-red-700"
                    >
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.phone}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="enquiry-message"
                    className="block text-xs font-medium tracking-[0.12em] uppercase text-[#171717] mb-2"
                  >
                    Message
                  </label>
                  <textarea
                    id="enquiry-message"
                    name="message"
                    rows={5}
                    value={values.message}
                    onChange={(event) => {
                      setValues((prev) => ({ ...prev, message: event.target.value }));
                      if (errors.message) {
                        setErrors((prev) => ({ ...prev, message: undefined }));
                      }
                    }}
                    placeholder="Tell us about the salon appointment or laundry service you would like to enquire about..."
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={
                      errors.message ? 'enquiry-message-error' : undefined
                    }
                    className={`w-full bg-[#FFFFFF] px-4 py-3.5 text-sm text-[#171717] placeholder:text-[#777777]/70 border transition-colors resize-y focus:outline-none ${
                      errors.message
                        ? 'border-red-700 focus:border-red-700'
                        : 'border-[#171717]/15 focus:border-[#C5A46D]'
                    }`}
                  />
                  {errors.message && (
                    <p
                      id="enquiry-message-error"
                      role="alert"
                      className="mt-2 flex items-center gap-1.5 text-xs text-red-700"
                    >
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.message}</span>
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2.5 px-7 py-4 text-xs font-medium tracking-[0.16em] uppercase bg-[#171717] text-white hover:bg-[#C5A46D] hover:text-[#171717] transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A46D]"
                >
                  <Send className="w-4 h-4" aria-hidden="true" />
                  <span>Prepare Enquiry</span>
                </button>

                <p className="text-xs leading-relaxed text-[#777777]">
                  Note: Direct email submission is not configured in this demo.
                  Submitting validates your details and lets you send the
                  enquiry immediately via WhatsApp.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
