import Link from 'next/link';

export default function Services() {
  const services = [
    {
      title: "IVF Treatment",
      description: "Advanced In-Vitro Fertilization using the latest laboratory techniques to maximize your chances of success.",
      icon: "biotech",
      colorClass: "bg-primary/20 text-accent-teal",
    },
    {
      title: "IUI Procedure",
      description: "Intrauterine Insemination as a less invasive starting point for many couples beginning their fertility journey.",
      icon: "medication_liquid",
      colorClass: "bg-secondary/30 text-[#d63384]",
    },
    {
      title: "Egg Freezing",
      description: "Preserve your future fertility options with our state-of-the-art cryopreservation technology.",
      icon: "ac_unit",
      colorClass: "bg-blue-100 dark:bg-blue-900/30 text-blue-600",
    },
  ];

  return (
    <section className="px-6 lg:px-20 py-20 bg-white dark:bg-background-dark/50">
      <div className="text-center max-w-2xl mx-auto mb-16">
        <h2 className="text-3xl lg:text-4xl font-bold mb-4 text-[#0d1b1b] dark:text-white">Comprehensive Fertility Services</h2>
        <p className="text-gray-600 dark:text-gray-400">
          We offer a full spectrum of advanced fertility treatments tailored to your unique journey.
        </p>
      </div>
      <div className="grid md:grid-cols-3 gap-8">
        {services.map((service, index) => (
          <div
            key={index}
            className="group p-8 rounded-3xl bg-background-light dark:bg-white/5 border border-transparent hover:border-primary hover:bg-white dark:hover:bg-white/10 transition-all shadow-sm hover:shadow-md"
          >
            <div
              className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform ${service.colorClass}`}
            >
              <span className="material-symbols-outlined text-3xl">{service.icon}</span>
            </div>
            <h3 className="text-xl font-bold mb-3 text-[#0d1b1b] dark:text-white">{service.title}</h3>
            <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed mb-6">
              {service.description}
            </p>
            <Link
              href="#"
              className="inline-flex items-center gap-2 text-sm font-bold text-accent-teal hover:underline"
            >
              Learn More <span className="material-symbols-outlined text-sm">arrow_forward</span>
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}
