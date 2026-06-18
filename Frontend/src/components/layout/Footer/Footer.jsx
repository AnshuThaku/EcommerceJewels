import FooterLinks from './FooterLinks';
import FooterContact from './FooterContact';
import FooterSocial from './FooterSocial';
import FooterBottom from './FooterBottom';

const Footer = () => {
  return (
    <footer className="bg-[#5B0000] text-white mt-16">
      {/* Top Section - Main Links */}
      <div className="border-b border-white/10">
        <div className="max-w-[1600px] mx-auto px-6 lg:px-12 py-16 lg:py-20">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12">
            {/* Column 1: Brand Logo & Description */}
            <div className="lg:col-span-1">
              <div className="flex flex-col leading-none mb-6">
                <h2
                  className="
                    text-white
                    text-3xl
                    tracking-[5px]
                    font-light
                    mb-1
                  "
                  style={{
                    fontFamily: "'Cormorant Garamond', 'Georgia', serif",
                  }}
                >
                  PRANAMI
                </h2>
                <span
                  className="
                    text-white
                    text-xs
                    tracking-[6px]
                    font-light
                  "
                  style={{
                    fontFamily: "'Cormorant Garamond', 'Georgia', serif",
                  }}
                >
                  JEWELS
                </span>
              </div>

              <p className="text-white/70 text-sm leading-relaxed">
                Crafting timeless jewellery for every occasion.
              </p>

              <p className="text-white/60 text-xs mt-4 leading-relaxed">
                Discover our exquisite collection of handcrafted jewellery pieces that celebrate elegance and luxury.
              </p>
            </div>

            {/* Column 2: Shop */}
            <FooterLinks
              title="Shop"
              links={[
                { label: 'Gold Jewellery', href: '#' },
                { label: 'Diamond Jewellery', href: '#' },
                { label: 'Earrings', href: '#' },
                { label: 'Rings', href: '#' },
                { label: 'Necklaces', href: '#' },
                { label: 'Bridal Collection', href: '#' },
              ]}
            />

            {/* Column 3: Customer Service */}
            <FooterLinks
              title="Customer Service"
              links={[
                { label: 'Track Order', href: '#' },
                { label: 'Shipping Policy', href: '#' },
                { label: 'Return Policy', href: '#' },
                { label: 'FAQs', href: '#' },
                { label: 'Contact Us', href: '#' },
              ]}
            />

            {/* Column 4: Company */}
            <FooterLinks
              title="Company"
              links={[
                { label: 'About Us', href: '#' },
                { label: 'Careers', href: '#' },
                { label: 'Blogs', href: '#' },
                { label: 'Privacy Policy', href: '#' },
                { label: 'Terms & Conditions', href: '#' },
              ]}
            />

            {/* Column 5: Contact */}
            <FooterContact />
          </div>
        </div>
      </div>

      {/* Middle Section - Social Media */}
      <div className="border-b border-white/10">
        <div className="max-w-[1600px] mx-auto px-6 lg:px-12 py-12 lg:py-16">
          <FooterSocial />
        </div>
      </div>

      {/* Bottom Section - Copyright & Payments */}
      <FooterBottom />
    </footer>
  );
};

export default Footer;
