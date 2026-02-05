export default function Stats() {
  const stats = [
    {
      icon: "monitoring",
      value: "75%",
      label: "IVF Success Rate",
    },
    {
      icon: "medical_services",
      value: "15+",
      label: "Years Experience",
    },
    {
      icon: "volunteer_activism",
      value: "5000+",
      label: "Happy Families",
    },
    {
      icon: "groups",
      value: "20+",
      label: "Expert Consultants",
    },
  ];

  return (
    <section className="px-6 lg:px-20 py-10">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <div
            key={index}
            className="p-8 rounded-2xl bg-white dark:bg-white/5 border border-[#cfe7e7] dark:border-white/10 text-center flex flex-col items-center gap-2 hover:border-primary transition-colors hover:shadow-sm"
          >
            <span className="material-symbols-outlined text-accent-teal text-4xl">
              {stat.icon}
            </span>
            <p className="text-4xl font-black text-[#0d1b1b] dark:text-white">{stat.value}</p>
            <p className="text-sm text-gray-500 font-medium">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
