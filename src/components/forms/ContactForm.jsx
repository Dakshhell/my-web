import { useMemo, useState } from 'react';
import { AlertCircle, CheckCircle2, Send } from 'lucide-react';
import { site } from '../../config/site';
import { serviceSelectOptions } from '../../data/content';
import WhatsAppIcon from '../ui/WhatsAppIcon';

const initialForm = {
  name: '',
  mobile: '',
  email: '',
  service: '',
  message: '',
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validate(form) {
  const errors = {};
  const name = form.name.trim();

  if (name.length < 2) errors.name = 'Please enter your full name.';
  else if (!/\p{L}/u.test(name)) errors.name = 'Please enter a valid name.';

  const digits = form.mobile.replace(/\D/g, '');
  const localMobile = digits.length === 12 && digits.startsWith('91') ? digits.slice(2) : digits;
  if (!/^[6-9]\d{9}$/.test(localMobile)) {
    errors.mobile = 'Enter a valid 10-digit Indian mobile number.';
  }

  if (!form.email.trim()) errors.email = 'Please enter your email address.';
  else if (!emailPattern.test(form.email.trim())) errors.email = 'Enter a valid email address.';

  if (!form.service) errors.service = 'Please select a service.';
  if (form.message.length > 800) errors.message = 'Please keep your message under 800 characters.';

  return errors;
}

function buildMessage(form) {
  const digits = form.mobile.replace(/\D/g, '');
  const localMobile = digits.length === 12 && digits.startsWith('91') ? digits.slice(2) : digits;

  const lines = [
    'Hello Sushant Sharma & Co.,',
    `I would like to enquire about ${form.service}.`,
    '',
    `Name: ${form.name.trim()}`,
    `Mobile: +91 ${localMobile.slice(0, 5)} ${localMobile.slice(5)}`,
    `Email: ${form.email.trim()}`,
    form.message.trim() ? `Message: ${form.message.trim()}` : null,
    '',
    'Please share further details.',
  ].filter((line) => line !== null);

  return lines.join('\n');
}

export default function ContactForm() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [openedLink, setOpenedLink] = useState('');

  const charCount = useMemo(() => form.message.length, [form.message.length]);

  const update = (field) => (event) => {
    const value = event.target.value;
    setForm((current) => ({ ...current, [field]: value }));
    setErrors((current) => {
      if (!current[field]) return current;
      const next = { ...current };
      delete next[field];
      return next;
    });
    if (openedLink) setOpenedLink('');
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextErrors = validate(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) {
      const firstField = Object.keys(nextErrors)[0];
      document.getElementById(`contact-${firstField}`)?.focus();
      return;
    }

    const text = buildMessage(form);
    const url = `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(text)}`;
    setOpenedLink(url);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const fieldClass = (field) =>
    `w-full rounded-xl border bg-white px-4 py-3 text-[13px] text-navy-900 placeholder:text-slate-400 transition-colors focus:outline-none focus:ring-2 ${
      errors[field]
        ? 'border-red-400/70 focus:border-red-400 focus:ring-red-100'
        : 'border-navy-900/10 hover:border-navy-900/20 focus:border-gold-500 focus:ring-gold-500/15'
    }`;

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="mb-1.5 block text-[10px] font-bold uppercase tracking-[0.16em] text-navy-800/75">
            Full Name <span className="text-gold-600">*</span>
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            value={form.name}
            onChange={update('name')}
            className={fieldClass('name')}
            placeholder="Your full name"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'contact-name-error' : undefined}
          />
          {errors.name ? (
            <p id="contact-name-error" className="mt-1.5 flex items-center gap-1 text-[10px] text-red-600">
              <AlertCircle className="h-3 w-3" aria-hidden="true" /> {errors.name}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor="contact-mobile" className="mb-1.5 block text-[10px] font-bold uppercase tracking-[0.16em] text-navy-800/75">
            Mobile Number <span className="text-gold-600">*</span>
          </label>
          <input
            id="contact-mobile"
            name="mobile"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            value={form.mobile}
            onChange={update('mobile')}
            className={fieldClass('mobile')}
            placeholder="10-digit mobile number"
            aria-invalid={Boolean(errors.mobile)}
            aria-describedby={errors.mobile ? 'contact-mobile-error' : undefined}
          />
          {errors.mobile ? (
            <p id="contact-mobile-error" className="mt-1.5 flex items-center gap-1 text-[10px] text-red-600">
              <AlertCircle className="h-3 w-3" aria-hidden="true" /> {errors.mobile}
            </p>
          ) : null}
        </div>
      </div>

      <div>
        <label htmlFor="contact-email" className="mb-1.5 block text-[10px] font-bold uppercase tracking-[0.16em] text-navy-800/75">
          Email Address <span className="text-gold-600">*</span>
        </label>
        <input
          id="contact-email"
          name="email"
          type="email"
          autoComplete="email"
          value={form.email}
          onChange={update('email')}
          className={fieldClass('email')}
          placeholder="you@example.com"
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? 'contact-email-error' : undefined}
        />
        {errors.email ? (
          <p id="contact-email-error" className="mt-1.5 flex items-center gap-1 text-[10px] text-red-600">
            <AlertCircle className="h-3 w-3" aria-hidden="true" /> {errors.email}
          </p>
        ) : null}
      </div>

      <div>
        <label htmlFor="contact-service" className="mb-1.5 block text-[10px] font-bold uppercase tracking-[0.16em] text-navy-800/75">
          Select Service <span className="text-gold-600">*</span>
        </label>
        <div className="relative">
          <select
            id="contact-service"
            name="service"
            value={form.service}
            onChange={update('service')}
            className={`${fieldClass('service')} appearance-none pr-10`}
            aria-invalid={Boolean(errors.service)}
            aria-describedby={errors.service ? 'contact-service-error' : undefined}
          >
            <option value="">Choose a service</option>
            {serviceSelectOptions.map((service) => (
              <option key={service} value={service}>
                {service}
              </option>
            ))}
            <option value="Other financial requirement">Other financial requirement</option>
          </select>
          <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[10px] text-navy-600">
            ▼
          </span>
        </div>
        {errors.service ? (
          <p id="contact-service-error" className="mt-1.5 flex items-center gap-1 text-[10px] text-red-600">
            <AlertCircle className="h-3 w-3" aria-hidden="true" /> {errors.service}
          </p>
        ) : null}
      </div>

      <div>
        <div className="mb-1.5 flex items-center justify-between gap-4">
          <label htmlFor="contact-message" className="block text-[10px] font-bold uppercase tracking-[0.16em] text-navy-800/75">
            Message
          </label>
          <span className={`text-[10px] tabular-nums ${charCount > 800 ? 'text-red-600' : 'text-slate-400'}`}>
            {charCount}/800
          </span>
        </div>
        <textarea
          id="contact-message"
          name="message"
          rows="4"
          value={form.message}
          onChange={update('message')}
          className={`${fieldClass('message')} resize-y`}
          placeholder="A short note about what you need help with."
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? 'contact-message-error' : 'contact-form-note'}
        />
        {errors.message ? (
          <p id="contact-message-error" className="mt-1.5 flex items-center gap-1 text-[10px] text-red-600">
            <AlertCircle className="h-3 w-3" aria-hidden="true" /> {errors.message}
          </p>
        ) : null}
      </div>

      <button
        type="submit"
        className="group inline-flex min-h-12 w-full items-center justify-center gap-2.5 rounded-full bg-[#25D366] px-6 py-3 text-[11px] font-bold uppercase tracking-[0.16em] text-[#06361f] shadow-[0_12px_30px_-12px_rgba(37,211,102,0.65)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#31dc72] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2"
      >
        <WhatsAppIcon className="h-4 w-4" />
        Send Enquiry via WhatsApp
        <Send className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
      </button>

      <p id="contact-form-note" className="text-center text-[10px] leading-4 text-slate-500">
        This opens WhatsApp with your details pre-filled. Your enquiry is sent only
        when you press <span className="font-semibold text-navy-700">Send</span> in WhatsApp.
      </p>

      <div aria-live="polite">
        {openedLink ? (
          <div className="rounded-xl border border-[#25D366]/30 bg-[#25D366]/[0.08] p-3 text-center">
            <p className="flex items-center justify-center gap-1.5 text-[11px] font-semibold text-[#0d6b3c]">
              <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
              WhatsApp was opened in a new tab.
            </p>
            <a
              href={openedLink}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 inline-block text-[10px] font-semibold text-navy-800 underline decoration-gold-500/60 underline-offset-2"
            >
              Didn&apos;t open? Use this link.
            </a>
          </div>
        ) : null}
      </div>
    </form>
  );
}
