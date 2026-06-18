const FooterLinks = ({ title, links }) => {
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
        {title}
      </h3>

      <ul className="space-y-3">
        {links.map((link, index) => (
          <li key={index}>
            <a
              href={link.href}
              className="
                text-white/70
                text-sm
                hover:text-white
                transition-colors duration-300
                hover:tracking-wider
              "
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default FooterLinks;
