import {ArrowUpRight, Mail} from 'lucide-react';
import {CONTACT_INFO, DISCIPLINES} from '../profileData';

const SOCIAL_HREFS = {
  facebook: CONTACT_INFO.socials.find((s) => s.label === 'Facebook')?.href ?? 'https://www.facebook.com/cyra.dematawaran',
  instagram: CONTACT_INFO.socials.find((s) => s.label === 'Instagram')?.href ?? 'https://www.instagram.com/cybd_/',
  tiktok: CONTACT_INFO.socials.find((s) => s.label === 'TikTok')?.href ?? 'https://www.tiktok.com/@cyrabd?lang=fr',
  youtube: CONTACT_INFO.socials.find((s) => s.label === 'YouTube')?.href ?? 'https://www.youtube.com/@cyrabd',
  linkedin: CONTACT_INFO.socials.find((s) => s.label === 'LinkedIn')?.href ?? 'https://www.linkedin.com/in/cyra-dematawaran-009579344/',
};

export function DigitalWhereabouts() {
  return (
    <div className="cyra-card2-inner">
      {/* Section 1: Unboxed horizontal disciplines with generous airy spacing (no lines) */}
      <section aria-label="Disciplines and committees" className="cyra-disc-section">
        <div className="cyra-disc-grid">
          {DISCIPLINES.map((item) => (
            <article key={item.index} className="cyra-disc-col">
              <div className="cyra-disc-head">
                <span className="cyra-disc-index font-mono tabular-nums">{item.index}</span>
                <h2 className="cyra-disc-title font-display font-bold">{item.title}</h2>
              </div>
              <p className="cyra-disc-desc">{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Section 2: Contact */}
      <section aria-label="Contact information" className="cyra-contact-section">
        <div className="cyra-contact-top">
          <h2 className="cyra-contact-heading font-display font-bold text-balance">
            {CONTACT_INFO.heading}
          </h2>
        </div>

        <div className="cyra-contact-links-wrap">
          <a
            href={CONTACT_INFO.emailHref}
            className="cyra-contact-email font-mono"
            aria-label={`Email Cyra at ${CONTACT_INFO.email}`}
          >
            <Mail className="cyra-contact-mail-icon" aria-hidden="true" />
            <span className="cyra-highlight-marker text-[#102638] font-medium">
              {CONTACT_INFO.email}
            </span>
            <ArrowUpRight className="cyra-contact-arrow" aria-hidden="true" />
          </a>

          <nav aria-label="Social profiles" className="cyra-contact-socials">
            {/* Facebook */}
            <a
              className="cyra-c2-social-link"
              href={SOCIAL_HREFS.facebook}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
            >
              <svg viewBox="0 0 36 36" aria-hidden="true">
                <defs>
                  <mask id="cyra-c2-mask-fb">
                    <rect width="36" height="36" fill="white" />
                    <path
                      d="M21.8 18.9l.5-3.4h-3.3v-2.2c0-.9.5-1.9 2-1.9h1.5V8.5s-1.4-.2-2.7-.2c-2.8 0-4.6 1.7-4.6 4.7v2.5h-3.1v3.4h3.1V28h3.8v-9.1h2.8z"
                      fill="black"
                    />
                  </mask>
                </defs>
                <circle cx="18" cy="18" r="18" fill="currentColor" mask="url(#cyra-c2-mask-fb)" />
              </svg>
            </a>

            {/* Instagram */}
            <a
              className="cyra-c2-social-link"
              href={SOCIAL_HREFS.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
            >
              <svg viewBox="0 0 36 36" aria-hidden="true">
                <defs>
                  <mask id="cyra-c2-mask-ig">
                    <rect width="36" height="36" fill="white" />
                    <rect
                      x="9.5"
                      y="9.5"
                      width="17"
                      height="17"
                      rx="4.8"
                      fill="none"
                      stroke="black"
                      strokeWidth="2.1"
                    />
                    <circle
                      cx="18"
                      cy="18"
                      r="3.9"
                      fill="none"
                      stroke="black"
                      strokeWidth="2.1"
                    />
                    <circle cx="22.7" cy="13.3" r="1.2" fill="black" />
                  </mask>
                </defs>
                <circle cx="18" cy="18" r="18" fill="currentColor" mask="url(#cyra-c2-mask-ig)" />
              </svg>
            </a>

            {/* TikTok */}
            <a
              className="cyra-c2-social-link"
              href={SOCIAL_HREFS.tiktok}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="TikTok"
            >
              <svg viewBox="0 0 36 36" aria-hidden="true">
                <defs>
                  <mask id="cyra-c2-mask-tt">
                    <rect width="36" height="36" fill="white" />
                    <path
                      d="M21.4 9.2c.4 2.1 1.8 3.6 4 3.9v2.8c-1.4-.1-2.8-.6-4-1.4v6.3c0 3.2-2.6 5.8-5.8 5.8s-5.8-2.6-5.8-5.8c0-3.1 2.5-5.7 5.6-5.8v2.9c-1.5.1-2.7 1.3-2.7 2.9 0 1.6 1.3 2.9 2.9 2.9s2.9-1.3 2.9-2.9V9.2h2.9z"
                      fill="black"
                    />
                  </mask>
                </defs>
                <circle cx="18" cy="18" r="18" fill="currentColor" mask="url(#cyra-c2-mask-tt)" />
              </svg>
            </a>

            {/* YouTube */}
            <a
              className="cyra-c2-social-link"
              href={SOCIAL_HREFS.youtube}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="YouTube"
            >
              <svg viewBox="0 0 36 36" aria-hidden="true">
                <defs>
                  <mask id="cyra-c2-mask-yt">
                    <rect width="36" height="36" fill="white" />
                    <rect x="8.8" y="11.6" width="18.4" height="12.8" rx="4" fill="black" />
                    <path d="M16 14.9l5.5 3.1-5.5 3.1v-6.2z" fill="white" />
                  </mask>
                </defs>
                <circle cx="18" cy="18" r="18" fill="currentColor" mask="url(#cyra-c2-mask-yt)" />
              </svg>
            </a>

            {/* LinkedIn */}
            <a
              className="cyra-c2-social-link"
              href={SOCIAL_HREFS.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            >
              <svg viewBox="0 0 36 36" aria-hidden="true">
                <defs>
                  <mask id="cyra-c2-mask-li">
                    <rect width="36" height="36" fill="white" />
                    <circle cx="12.5" cy="12.3" r="1.75" fill="black" />
                    <rect x="11" y="15.4" width="3" height="9.6" fill="black" />
                    <path
                      d="M16.6 15.4h2.9v1.3c.6-.9 1.7-1.6 3.2-1.6 2.7 0 4 1.7 4 4.5V25h-3v-4.9c0-1.4-.5-2.3-1.9-2.3-1.3 0-2.2.9-2.2 2.4V25h-3v-9.6z"
                      fill="black"
                    />
                  </mask>
                </defs>
                <circle cx="18" cy="18" r="18" fill="currentColor" mask="url(#cyra-c2-mask-li)" />
              </svg>
            </a>
          </nav>
        </div>
      </section>
    </div>
  );
}
