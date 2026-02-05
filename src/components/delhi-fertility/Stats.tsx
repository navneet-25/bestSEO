export default function Stats() {
  return (
    <section className="w-full bg-navy-deep py-12 px-6">
      <div className="max-w-7xl mx-auto flex flex-wrap justify-between gap-8">
        <div className="flex flex-col items-center md:items-start w-full md:w-auto">
          <span className="text-primary text-4xl font-black">25,000+</span>
          <span className="text-slate-400 text-sm font-medium uppercase tracking-widest mt-1">Successful IVF Cycles</span>
        </div>
        <div className="h-12 w-px bg-slate-800 hidden md:block"></div>
        <div className="flex flex-col items-center md:items-start w-full md:w-auto">
          <span className="text-primary text-4xl font-black">78%</span>
          <span className="text-slate-400 text-sm font-medium uppercase tracking-widest mt-1">IVF Success Rates</span>
        </div>
        <div className="h-12 w-px bg-slate-800 hidden md:block"></div>
        <div className="flex flex-col items-center md:items-start w-full md:w-auto">
          <span className="text-primary text-4xl font-black">30+</span>
          <span className="text-slate-400 text-sm font-medium uppercase tracking-widest mt-1">Years Experience</span>
        </div>
        <div className="h-12 w-px bg-slate-800 hidden md:block"></div>
        <div className="flex flex-col items-center md:items-start w-full md:w-auto">
          <span className="text-primary text-4xl font-black">99%</span>
          <span className="text-slate-400 text-sm font-medium uppercase tracking-widest mt-1">Patient Satisfaction</span>
        </div>
      </div>
    </section>
  );
}
