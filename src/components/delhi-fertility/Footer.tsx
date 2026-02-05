import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-navy-deep text-slate-400 py-16 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1">
            <div className="flex flex-col gap-3 mb-6">
               <div className="flex flex-col">
                  <h1 className="text-2xl font-black tracking-tighter text-white uppercase leading-none">
                    Karan <span className="text-primary">Fertility</span>
                  </h1>
               </div>
            </div>
            <p className="text-sm leading-relaxed mb-6">Best IVF Center for Infertility Treatment in Delhi and NCR.</p>
             <p className="text-sm leading-relaxed text-white font-bold">Call: (+91)-83778 55100</p>
          </div>
          <div>
            <h5 className="text-white font-bold mb-6">Fertility Treatments</h5>
            <ul className="space-y-3 text-sm">
              <li><Link href="#" className="hover:text-primary transition-colors">IVF Treatment</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">ICSI Treatment</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">IUI Treatment</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">Egg Freezing</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">Male Infertility</Link></li>
            </ul>
          </div>
          <div>
            <h5 className="text-white font-bold mb-6">Quick Links</h5>
            <ul className="space-y-3 text-sm">
              <li><Link href="#" className="hover:text-primary transition-colors">Our Centers</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">About Us</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">Our Doctors</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">Patient Testimonials</Link></li>
               <li><Link href="#" className="hover:text-primary transition-colors">Contact Us</Link></li>
            </ul>
          </div>
          <div>
            <h5 className="text-white font-bold mb-6">Newsletter</h5>
            <p className="text-sm mb-4">Subscribe for fertility tips and news.</p>
            <div className="flex gap-2">
              <input 
                className="bg-slate-800 border-none rounded-lg text-sm w-full focus:ring-1 focus:ring-primary px-4 py-3 text-white" 
                placeholder="Email address" 
                type="email"
              />
              <button className="bg-primary text-navy-deep px-4 py-2 rounded-lg font-bold hover:brightness-110 transition-all cursor-pointer flex items-center justify-center">
                <span className="material-symbols-outlined">send</span>
              </button>
            </div>
          </div>
        </div>
        <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-xs">© {new Date().getFullYear()} Karan Fertility Center. All Rights Reserved.</p>
          <div className="flex gap-6">
            <Link href="#" className="hover:text-primary transition-colors"><span className="material-symbols-outlined">social_leaderboard</span></Link>
            <Link href="#" className="hover:text-primary transition-colors"><span className="material-symbols-outlined">camera_enhance</span></Link>
            <Link href="#" className="hover:text-primary transition-colors"><span className="material-symbols-outlined">video_library</span></Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
