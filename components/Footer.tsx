import { Coffee, Heart, MapPin, Phone } from "lucide-react";
import { FaFacebookF, FaInstagram, FaTiktok } from "react-icons/fa6";

const socials = [
  {
    name: "Instagram",
    href: "https://www.instagram.com/arbabianscafe/?hl=en",
    Icon: FaInstagram,
  },
  {
    name: "TikTok",
    href: "https://www.tiktok.com/@arbabianscafe",
    Icon: FaTiktok,
  },
  {
    name: "Facebook",
    href: "https://www.facebook.com/p/Arbabians-Cafe-61577833860483/",
    Icon: FaFacebookF,
  },
];

const Footer = () => {
  return (
    <footer id="contact" className="bg-espresso px-6 pt-14 text-cream md:px-12">
      <div className="mx-auto grid max-w-7xl gap-10 text-center md:grid-cols-3 md:text-left">
        {/* Brand */}
        <div>
          <div className="flex items-center justify-center gap-2 md:justify-start">
            <Coffee className="text-gold" />
            <h2 className="font-heading text-3xl font-bold">Arbabians Cafe</h2>
          </div>
          <p className="mt-2 text-xs tracking-widest text-cream/60">
            Eat · Drink · Relax
          </p>
        </div>

        {/* Quick links */}
        <div>
          <h4 className="mb-4 text-xs font-bold uppercase tracking-[0.3em] text-gold">
            Quick Links
          </h4>
          <ul className="space-y-2 text-sm text-cream/80">
            <li>
              <a href="#menu" className="duration-300 hover:text-gold">
                Menu
              </a>
            </li>
            <li>
              <a href="#about" className="duration-300 hover:text-gold">
                About
              </a>
            </li>
            <li>
              <a href="#hours" className="duration-300 hover:text-gold">
                Hours
              </a>
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="mb-4 text-xs font-bold uppercase tracking-[0.3em] text-gold">
            Contact
          </h4>
          <ul className="space-y-3 text-sm text-cream/80">
            <li className="flex items-center justify-center gap-2 md:justify-start">
              <Phone size={16} className="shrink-0 text-gold" />
              <a
                href="tel:+92 314 1100252"
                className="duration-300 hover:text-gold"
              >
                +92 314 1100252
              </a>
            </li>
            <li className="flex items-center justify-center gap-2 md:justify-start">
              <MapPin size={16} className="shrink-0 text-gold" />
              <span>Hussain abad, Hazara Town, Quetta</span>
            </li>
          </ul>

          <div className="mt-5 flex items-center justify-center gap-3 md:justify-start">
            {socials.map(({ name, href, Icon }) => (
              <a
                key={name}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={name}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-gold/40 text-gold duration-300 hover:bg-gold hover:text-espresso"
              >
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="mx-auto mt-12 flex max-w-7xl flex-col items-center gap-3 border-t border-white/10 py-6 text-xs text-cream/60 md:flex-row md:justify-between">
        <p>© 2026 Arbabians Cafe. All rights reserved.</p>
        <p className="flex items-center gap-1.5">
          Made with <Heart size={14} className="fill-gold text-gold" /> in
          Pakistan
        </p>
      </div>
    </footer>
  );
};

export default Footer;
