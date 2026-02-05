import Link from 'next/link';

export default function Treatments() {
  const treatments = [
    {
      title: "IVF Treatment",
      description: "Advanced laboratory techniques including Blastocyst culture for higher success rates.",
      icon: "biotech",
    },
    {
      title: "ICSI Procedure",
      description: "Intracytoplasmic Sperm Injection for precision fertilization in specific male infertility cases.",
      icon: "science",
    },
    {
      title: "Egg Freezing",
      description: "Preserve your fertility today for future parenthood using advanced vitrification tech.",
      icon: "ac_unit",
    },
    {
      title: "Male Fertility",
      description: "Comprehensive diagnostics, TESA/MESA, and specialized urology care.",
      icon: "male",
    },
  ];

  return (
    <section className="py-24 px-6 bg-white dark:bg-background-dark">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <span className="text-primary font-bold tracking-widest uppercase text-sm">Specialized Care</span>
            <h2 className="text-4xl font-black text-navy-deep dark:text-white mt-2">Comprehensive Fertility Solutions</h2>
            <p className="text-slate-500 mt-4 leading-relaxed">We provide a full spectrum of world-class assisted reproductive technologies tailored to your specific clinical needs.</p>
          </div>
          <button className="group flex items-center gap-2 text-navy-deep dark:text-white font-bold hover:text-primary transition-colors cursor-pointer">
            Explore All Treatments <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_forward</span>
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {treatments.map((item, index) => (
            <div key={index} className="group p-8 rounded-3xl border border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50 hover:bg-white dark:hover:bg-slate-800 hover:shadow-2xl transition-all">
              <div className="size-14 rounded-2xl bg-primary/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined text-primary text-3xl">{item.icon}</span>
              </div>
              <h3 className="text-xl font-bold mb-3 text-navy-deep dark:text-white">{item.title}</h3>
              <p className="text-slate-500 text-sm leading-relaxed mb-6">{item.description}</p>
              <Link href="#" className="inline-flex items-center gap-1 text-primary font-bold text-sm uppercase tracking-wider hover:underline">
                Read More <span className="material-symbols-outlined text-lg">chevron_right</span>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
