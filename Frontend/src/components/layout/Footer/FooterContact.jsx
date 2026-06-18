import { Phone, Mail, MapPin, Instagram, Facebook, Youtube } from 'lucide-react';

const FooterContact = () => {
  const contactItems = [
    {
      icon: Phone,
      label: '+91 1800 200 2000',
      href: 'tel:+918002002000',
    },
    {
      icon: Mail,
      label: 'support@pranamiJ ewels.com',
      href: 'mailto:support@pranami jewels.com',
    },
    {
      icon: MapPin,
      label: '123 Jewel Street, Mumbai',
      href: '#',
    },
  ];

  const socialIcons = [
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Youtube, href: '#', label: 'YouTube' },
  ];

  return (
    <div>
      <h3
        className="
          text-white
          text-lg
          font-semibold
          tracking-wider
          mb-6
          uppercase
          text-sm
        "
      >
        Contact
      </h3>

      {/* Contact Items */}
      <div className="space-y-4 mb-6">
        {contactItems.map((item, index) => {
          const Icon = item.icon;
          return (
            <a
              key={index}
              href={item.href}
              className="
                flex items-start gap-3
                text-white/70
                text-sm
                hover:text-white
                transition-colors duration-300
                group
              "
            >
              <Icon size={18} className="flex-shrink-0 mt-0.5 group-hover:text-[#FFD700] transition-colors" />
              <span className="break-all">{item.label}</span>
            </a>
          );
        })}
      </div>

      {/* Social Icons Below Contact */}
      <div className="pt-4 border-t border-white/20">
        <p className="text-white/70 text-xs mb-3 uppercase tracking-wider">Follow</p>
        <div className="flex gap-4">
          {socialIcons.map((social, index) => {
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
                  hover:scale-110
                  p-2
                  hover:bg-white/10
                  rounded-full
                "
              >
                <Icon size={20} />
              </a>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default FooterContact;
