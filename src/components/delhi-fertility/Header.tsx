import Link from 'next/link';

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-background-dark/95 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-6 h-24 flex items-center justify-between">
        <div className="flex items-center gap-3">
            {/* Logo placeholder - replacing text with Image later if needed */}
           <div className="flex flex-col">
              <h1 className="text-2xl font-black tracking-tighter text-navy-deep dark:text-white uppercase leading-none">
                Karan <span className="text-primary">Fertility</span>
              </h1>
              <span className="text-[0.65rem] font-bold tracking-widest text-slate-500 uppercase">Center for Life</span>
           </div>
        </div>
        
        <nav className="hidden lg:flex items-center gap-8">
          <Link href="#" className="text-sm font-semibold hover:text-primary transition-colors text-slate-800 dark:text-slate-100">Fertility Treatments</Link>
          <Link href="#" className="text-sm font-semibold hover:text-primary transition-colors text-slate-800 dark:text-slate-100">Our Centers</Link>
          <Link href="#" className="text-sm font-semibold hover:text-primary transition-colors text-slate-800 dark:text-slate-100">About Us</Link>
          <Link href="#" className="text-sm font-semibold hover:text-primary transition-colors text-slate-800 dark:text-slate-100">Testimonials</Link>
           <Link href="#" className="text-sm font-semibold hover:text-primary transition-colors text-slate-800 dark:text-slate-100">Contact Us</Link>
        </nav>

        <div className="flex items-center gap-4">
           <a href="tel:+918377855100" className="hidden xl:flex items-center gap-2 text-sm font-bold text-navy-deep dark:text-white hover:text-primary transition-colors">
              <span className="material-symbols-outlined text-primary text-xl">call</span>
              (+91)-83778 55100
           </a>
          <button className="bg-primary text-navy-deep px-6 py-2.5 rounded-lg text-sm font-bold hover:brightness-110 transition-all shadow-lg shadow-primary/20 cursor-pointer">
            Book Appointment
          </button>
        </div>
      </div>
    </header>
  );
}
