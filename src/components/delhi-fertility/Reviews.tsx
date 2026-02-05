export default function Reviews() {
  const reviews = [
    {
      source: "Google",
      rating: "4.8",
      count: "1622 Reviews",
      icon: "reviews", // simplified icon mapping
      color: "text-blue-500"
    },
    {
      source: "YouTube",
      rating: "8.75K",
      count: "Subscribers",
      icon: "subscriptions",
      color: "text-red-500"
    },
    {
      source: "Justdial",
      rating: "4.8",
      count: "572 Reviews",
      icon: "thumb_up",
      color: "text-orange-500"
    },
    {
      source: "Practo",
      rating: "5.0",
      count: "554 Patient Stories",
      icon: "healing",
      color: "text-purple-500"
    },
    {
      source: "Facebook",
      rating: "35K",
      count: "Followers",
      icon: "thumb_up_alt",
      color: "text-blue-600"
    }
  ];

  return (
    <section className="py-16 px-6 bg-white dark:bg-slate-900 border-b border-slate-100 dark:border-slate-800">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
           <h2 className="text-3xl font-black text-navy-deep dark:text-white">What Makes Us One of the Best IVF Clinics</h2>
           <p className="text-slate-500 mt-4 max-w-4xl mx-auto">
                State-of-the-art laboratory facilities... personalized treatment plans... commitment to patient support.
           </p>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
          {reviews.map((item, index) => (
            <div key={index} className="flex flex-col items-center justify-center p-6 bg-slate-50 dark:bg-slate-800 rounded-2xl hover:-translate-y-1 transition-transform cursor-default">
              <div className={`mb-3 ${item.color}`}>
                 <span className="material-symbols-outlined text-4xl">{item.icon}</span>
              </div>
              <h4 className="text-2xl font-black text-navy-deep dark:text-white">{item.rating}</h4>
              <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mt-1">{item.source}</p>
              <p className="text-xs text-slate-500 mt-1">{item.count}</p>
            </div>
          ))}
        </div>
        
        <div className="flex flex-wrap items-center justify-center gap-6 mt-12">
            <a href="tel:+918377855100" className="flex items-center gap-2 bg-navy-deep text-white px-6 py-3 rounded-full font-bold hover:opacity-90 transition-all">
                <span className="material-symbols-outlined text-sm">call</span>
                +91-83778 55100
            </a>
            <button className="flex items-center gap-2 bg-primary text-navy-deep px-6 py-3 rounded-full font-bold hover:brightness-110 transition-all">
                <span className="material-symbols-outlined text-sm">calendar_month</span>
                Make An Appointment
            </button>
        </div>
      </div>
    </section>
  );
}
