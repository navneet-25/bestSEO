import Link from 'next/link';
import Image from 'next/image';

export default function Header() {
  return (
    <>
      <div className="bg-white dark:bg-background-dark shadow-sm sticky top-0 z-50">
        {/* Desktop Header */}
        <div className="hidden md:flex container mx-auto px-4 py-3 items-center justify-between">
          <Link href="/">
             <div className="flex items-center gap-2">
                <img 
                  src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSPNT7cVwtckH-4ZAUmOl_V-8DSiPgxcFJLeQ&s" 
                  alt="Crysta IVF" 
                  className="h-16 w-auto object-contain"
                />
             </div>
          </Link>

          <div>
            <a href="tel:+919990044555" className="flex items-center gap-2 bg-brand-pink text-white px-6 py-2 rounded-full font-bold shadow-lg hover:shadow-xl hover:bg-opacity-90 transition-all">
              <span className="material-symbols-outlined">call</span>
              <span>9990044555</span>
            </a>
          </div>
        </div>

        {/* Mobile Header */}
        <div className="flex md:hidden container mx-auto px-4 py-3 items-center justify-between">
           <Link href="/">
             <div className="flex items-center gap-2">
                <img 
                  src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSPNT7cVwtckH-4ZAUmOl_V-8DSiPgxcFJLeQ&s" 
                  alt="Crysta IVF" 
                  className="h-10 w-auto object-contain"
                />
             </div>
          </Link>
          <div>
            <a href="tel:+919990044555" className="flex items-center justify-center">
              <div className="bg-brand-pink text-white px-4 py-1.5 rounded-full text-sm font-bold flex items-center gap-1 shadow-md">
                 <span className="material-symbols-outlined text-sm">call</span>
                 <span>Call Us</span>
              </div>
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
