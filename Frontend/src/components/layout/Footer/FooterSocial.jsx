import { Instagram, Facebook, Twitter, Youtube, Linkedin } from 'lucide-react';

const FooterSocial = () => {
  const socialLinks = [
    { icon: Instagram, label: 'Instagram', href: '#' },
    { icon: Facebook, label: 'Facebook', href: '#' },
    { icon: Twitter, label: 'Twitter (X)', href: '#' },
    { icon: Youtube, label: 'YouTube', href: '#' },
    { icon: Linkedin, label: 'Pinterest', href: '#' },
  ];

  return (
    <div className="flex flex-col items-center">
      <h3
        className="
          text-white
          text-lg
          font-semibold
          tracking-wider
          mb-8
          uppercase
        "
      >
        Follow Us
      </h3>

      <div className="flex flex-wrap justify-center gap-6">
        {socialLinks.map((social, index) => {
          const Icon = social.icon;
          return (
            <a
              key={index}
              href={social.href}
              aria-label={social.label}
              className="
                text-white/70
                hover:text-white
                transition-all duration-300
                p-3
                rounded-full
                hover:bg-white/10
                hover:scale-110
                group
              "
            >
              <Icon size={24} />
            </a>
          );
        })}
      </div>
    </div>
  );
};

export default FooterSocial;
