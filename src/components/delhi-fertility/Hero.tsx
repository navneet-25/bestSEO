export default function Hero() {
  return (
    <section className="relative w-full pt-8 pb-16 lg:py-20 px-6 bg-gradient-to-br from-rose-50 to-white dark:from-slate-900 dark:to-background-dark">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Content */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-300 w-fit">
            <span className="material-symbols-outlined text-sm">award_star</span>
            <span className="text-xs font-bold uppercase tracking-widest">#1 IVF Center in Delhi NCR</span>
          </div>
          
          <h1 className="text-4xl lg:text-6xl font-black leading-[1.15] text-navy-deep dark:text-white">
            Best IVF Center for <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-rose-500">Infertility Treatment</span> in Delhi and NCR
          </h1>
          
          <p className="text-lg text-slate-600 dark:text-slate-400 max-w-xl leading-relaxed">
            Book an appointment online with our IVF specialists at your nearest <strong className="text-navy-deep dark:text-slate-200">Karan Fertility</strong> IVF clinic today!
          </p>

          <div className="flex flex-wrap gap-4 mt-2">
            <button className="bg-navy-deep text-white px-8 py-4 rounded-lg text-lg font-bold shadow-xl hover:translate-y-[-2px] transition-all flex items-center gap-2 cursor-pointer">
              <span>Book An Appointment</span>
              <span className="material-symbols-outlined text-sm">arrow_forward</span>
            </button>
          </div>
          
          <div className="grid grid-cols-3 gap-4 mt-8 pt-8 border-t border-slate-200 dark:border-slate-800">
             <div>
                <p className="text-3xl font-black text-primary">25k+</p>
                <p className="text-xs font-bold uppercase text-slate-500 mt-1">IVF Cycles</p>
             </div>
             <div>
                <p className="text-3xl font-black text-primary">78%</p>
                <p className="text-xs font-bold uppercase text-slate-500 mt-1">Success Rate</p>
             </div>
             <div>
                <p className="text-3xl font-black text-primary">30+</p>
                <p className="text-xs font-bold uppercase text-slate-500 mt-1">Years Exp.</p>
             </div>
          </div>
        </div>

        {/* Right Form / Image Area */}
        <div className="lg:col-span-5 relative">
            <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-2xl p-6 lg:p-8 border border-slate-100 dark:border-slate-700 relative z-10">
                <h3 className="text-2xl font-bold text-navy-deep dark:text-white mb-6">Book a Quick Doctor Consultation</h3>
                <form className="flex flex-col gap-4">
                    <div>
                        <input type="text" placeholder="Name*" className="w-full px-4 py-3 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all text-sm outline-none" />
                    </div>
                    <div>
                        <input type="tel" placeholder="Phone Number*" className="w-full px-4 py-3 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all text-sm outline-none" />
                    </div>
                    <div>
                        <textarea placeholder="Message" rows={3} className="w-full px-4 py-3 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all text-sm outline-none resize-none"></textarea>
                    </div>
                    <button type="button" className="w-full bg-primary text-navy-deep font-bold py-4 rounded-lg hover:brightness-110 transition-all shadow-lg shadow-primary/20 mt-2 cursor-pointer">
                        Get a Call Back
                    </button>
                </form>
            </div>
            
            {/* Decorative background elements */}
            <div className="absolute top-10 -right-10 w-full h-full bg-navy-deep/5 rounded-3xl -z-10 rotate-3"></div>
            <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-rose-200/50 dark:bg-rose-900/20 rounded-full blur-3xl -z-10"></div>
        </div>
      </div>
    </section>
  );
}
