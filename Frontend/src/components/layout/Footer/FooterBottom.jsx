import { CreditCard } from 'lucide-react';

const FooterBottom = () => {
  const paymentMethods = [
    { name: 'Visa', color: 'bg-blue-500' },
    { name: 'Mastercard', color: 'bg-red-500' },
    { name: 'RuPay', color: 'bg-purple-600' },
    { name: 'UPI', color: 'bg-orange-500' },
    { name: 'Paytm', color: 'bg-blue-600' },
    { name: 'Razorpay', color: 'bg-gray-700' },
  ];

  return (
    <div className="bg-[#3D0000]/50">
      <div className="max-w-[1600px] mx-auto px-6 lg:px-12 py-8 lg:py-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          {/* Left: Copyright */}
          <div className="text-center md:text-left">
            <p className="text-white/70 text-sm">
              © 2026 Pranami Jewels. All Rights Reserved.
            </p>
          </div>

          {/* Right: Payment Methods */}
          <div className="flex flex-col items-center md:items-end gap-3">
            <div className="flex items-center gap-2 text-white/70">
              <CreditCard size={18} />
              <span className="text-sm font-semibold">Accepted Payment Methods:</span>
            </div>

            <div className="flex flex-wrap gap-3 justify-center md:justify-end">
              {paymentMethods.map((method, index) => (
                <div
                  key={index}
                  className="
                    flex items-center gap-2
                    px-3 py-2
                    bg-white/10
                    hover:bg-white/20
                    rounded
                    transition-all duration-300
                    cursor-pointer
                    group
                  "
                >
                  <div className={`w-5 h-3 rounded ${method.color}`} />
                  <span className="text-white/80 text-xs font-medium group-hover:text-white transition-colors">
                    {method.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/10 mt-6 pt-4">
          <p className="text-center text-white/50 text-xs">
            Secure shopping with industry-standard encryption
          </p>
        </div>
      </div>
    </div>
  );
};

export default FooterBottom;
