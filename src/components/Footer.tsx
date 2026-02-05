import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-white dark:bg-background-dark border-t border-[#e7f3f3] dark:border-white/10 px-6 lg:px-20 py-16 mt-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        <div className="flex flex-col gap-6">
          <div className="flex items-center gap-2">
            <h2 className="text-xl font-bold tracking-tight text-[#0d1b1b] dark:text-white">
              Crysta <span className="text-brand-pink">IVF</span>
            </h2>
          </div>
          <p className="text-sm text-gray-500 leading-relaxed">
            Premium fertility care in Delhi. Dedicated to helping you build the family you've always dreamed of.
          </p>
          <div className="flex gap-4">
            <Link href="#" className="text-gray-400 hover:text-brand-pink transition-colors">
              <span className="material-symbols-outlined">public</span>
            </Link>
            <Link href="#" className="text-gray-400 hover:text-brand-pink transition-colors">
              <span className="material-symbols-outlined">share</span>
            </Link>
          </div>
        </div>
        <div>
          <h4 className="font-bold mb-6 text-[#0d1b1b] dark:text-white">Quick Links</h4>
          <ul className="flex flex-col gap-4 text-sm text-gray-500">
            <li><Link href="#" className="hover:text-brand-pink transition-colors">About Our Clinic</Link></li>
            <li><Link href="#" className="hover:text-brand-pink transition-colors">Our Specialists</Link></li>
            <li><Link href="#" className="hover:text-brand-pink transition-colors">Success Rates</Link></li>
            <li><Link href="#" className="hover:text-brand-pink transition-colors">Pricing Plans</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold mb-6 text-[#0d1b1b] dark:text-white">Services</h4>
          <ul className="flex flex-col gap-4 text-sm text-gray-500">
            <li><Link href="#" className="hover:text-brand-pink transition-colors">IVF Treatment</Link></li>
            <li><Link href="#" className="hover:text-brand-pink transition-colors">IUI Procedure</Link></li>
            <li><Link href="#" className="hover:text-brand-pink transition-colors">Egg Freezing</Link></li>
            <li><Link href="#" className="hover:text-brand-pink transition-colors">Male Infertility</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold mb-6 text-[#0d1b1b] dark:text-white">Contact Us</h4>
          <ul className="flex flex-col gap-4 text-sm text-gray-500">
            <li className="flex gap-3">
              <span className="material-symbols-outlined text-sm text-brand-pink">location_on</span>
              <span>South Delhi, New Delhi, India</span>
            </li>
            <li className="flex gap-3">
              <span className="material-symbols-outlined text-sm text-brand-pink">phone</span>
              <span>+91 9990044555</span>
            </li>
            <li className="flex gap-3">
              <span className="material-symbols-outlined text-sm text-brand-pink">mail</span>
              <span>contact@crystaivf.com</span>
            </li>
          </ul>
        </div>
      </div>
      <div className="mt-16 pt-8 border-t border-gray-100 dark:border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-400">
        <p>© 2024 Crysta IVF Center. All rights reserved.</p>
        <div className="flex gap-6">
          <Link href="#" className="hover:underline">Privacy Policy</Link>
          <Link href="#" className="hover:underline">Terms of Service</Link>
        </div>
      </div>
    </footer>
  );
}
