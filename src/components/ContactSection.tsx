import { useState, type FormEvent } from 'react';
import { Check, Copy, Github, Linkedin, Mail, MapPin, Send } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import {
  buildMailtoFallbackUrl,
  hasContactErrors,
  validateContactForm,
  type ContactFormErrors,
} from '../utils/portfolioLogic';
import { MagneticWrapper } from './MagneticWrapper';

export function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const { contact } = PORTFOLIO_DATA;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const nextErrors = validateContactForm({ name, email, message });
    setErrors(nextErrors);

    if (hasContactErrors(nextErrors)) {
      setSubmitted(false);
      return;
    }

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    window.location.href = buildMailtoFallbackUrl(contact.email, {
      name: trimmedName,
      email: trimmedEmail,
      message: trimmedMessage,
    });

    setSubmitted(true);
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <section id="contact" className="relative py-20 lg:py-24">
      <div className="max-w-[1140px] mx-auto px-5 sm:px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        {/* Left: Editorial invitation & links */}
        <div>
          <p className="font-mono-code text-xs uppercase tracking-[0.2em] text-[#f472b6] mb-2">
            Get in Touch
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-tight text-[#f4edfa] leading-[1.15]">
            {contact.headingStart}
            <span className="font-editorial-serif text-pink-violet-grad">
              {contact.headingAccent}
            </span>
          </h2>
          <p className="mt-4 text-base text-[#a99bbd] max-w-md leading-relaxed">
            {contact.supportingText}
          </p>

          <div className="mt-7 space-y-3 max-w-md">
            <div className="plum-glass-card rounded-2xl p-4 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <span className="w-10 h-10 rounded-full border border-white/12 bg-white/[0.05] flex items-center justify-center shrink-0">
                  <Mail className="w-4 h-4 text-[#f472b6]" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="text-[11px] uppercase tracking-wider text-[#a99bbd]">
                    Email
                  </p>
                  <p className="text-sm font-medium text-[#f4edfa] truncate">
                    {contact.email}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email to clipboard"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-white/14 bg-white/[0.05] text-xs font-medium text-[#f4edfa] hover:border-[#f472b6]/55 transition-colors cursor-pointer shrink-0"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-[#f472b6]" aria-hidden="true" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={contact.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-white/12 bg-white/[0.04] text-xs sm:text-sm font-medium text-[#f4edfa] hover:border-[#f472b6]/55 transition-colors"
              >
                <Github className="w-4 h-4 text-[#f472b6]" aria-hidden="true" />
                <span>GitHub</span>
              </a>

              <a
                href={contact.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-white/12 bg-white/[0.04] text-xs sm:text-sm font-medium text-[#f4edfa] hover:border-[#f472b6]/55 transition-colors"
              >
                <Linkedin className="w-4 h-4 text-[#c084fc]" aria-hidden="true" />
                <span>LinkedIn</span>
              </a>

              <span className="inline-flex items-center gap-1.5 text-xs text-[#a99bbd] px-2">
                <MapPin className="w-3.5 h-3.5 text-[#f472b6]" aria-hidden="true" />
                <span>{contact.location}</span>
              </span>
            </div>
          </div>
        </div>

        {/* Right: Validated interactive message form */}
        <form
          onSubmit={handleSubmit}
          noValidate
          className="plum-glass-card rounded-3xl p-6 sm:p-7 space-y-4"
        >
          <div>
            <label
              htmlFor="contact-name"
              className="block text-xs font-medium text-[#a99bbd] mb-1.5"
            >
              Your name
            </label>
            <input
              id="contact-name"
              type="text"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
              }}
              placeholder="Your name"
              aria-invalid={Boolean(errors.name)}
              className="w-full px-4 py-3 rounded-2xl border border-white/12 bg-[#120a1c]/65 text-sm text-[#f4edfa] placeholder-[#a99bbd]/60 focus:outline-none focus:border-[#f472b6]"
            />
            {errors.name && (
              <p className="mt-1.5 text-xs text-[#fda4af]">{errors.name}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="contact-email"
              className="block text-xs font-medium text-[#a99bbd] mb-1.5"
            >
              Your email
            </label>
            <input
              id="contact-email"
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
              }}
              placeholder="Your email address"
              aria-invalid={Boolean(errors.email)}
              className="w-full px-4 py-3 rounded-2xl border border-white/12 bg-[#120a1c]/65 text-sm text-[#f4edfa] placeholder-[#a99bbd]/60 focus:outline-none focus:border-[#f472b6]"
            />
            {errors.email && (
              <p className="mt-1.5 text-xs text-[#fda4af]">{errors.email}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="contact-message"
              className="block text-xs font-medium text-[#a99bbd] mb-1.5"
            >
              Your message
            </label>
            <textarea
              id="contact-message"
              rows={4}
              value={message}
              onChange={(e) => {
                setMessage(e.target.value);
                if (errors.message)
                  setErrors((prev) => ({ ...prev, message: undefined }));
              }}
              placeholder="Tell me about your team, project, or opportunity..."
              aria-invalid={Boolean(errors.message)}
              className="w-full px-4 py-3 rounded-2xl border border-white/12 bg-[#120a1c]/65 text-sm text-[#f4edfa] placeholder-[#a99bbd]/60 focus:outline-none focus:border-[#f472b6] resize-y"
            />
            {errors.message && (
              <p className="mt-1.5 text-xs text-[#fda4af]">{errors.message}</p>
            )}
          </div>

          <div className="pt-1 flex flex-wrap items-center justify-between gap-3">
            <MagneticWrapper strength={0.2}>
              <button
                type="submit"
                aria-label="Send message"
                className="btn-plum-primary inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold text-white cursor-pointer whitespace-nowrap"
              >
                <span>Send message</span>
                <Send className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </MagneticWrapper>

            {submitted && (
              <p
                role="status"
                className="text-xs sm:text-sm font-medium text-emerald-300"
              >
                Opening your email app so you can send your message...
              </p>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}
