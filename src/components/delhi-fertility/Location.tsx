export default function Location() {
  const clinics = [
    {
      name: "Delhi",
      address: "3rd Floor, M-2, South Extension II, Block M, New Delhi, Delhi 110049",
      contact: "info@karanfertility.com",
      phone: "+91-8377855100",
      mapLink: "https://maps.app.goo.gl/HE3DXPtZC6Tj9Ezp7"
    },
    {
      name: "Noida 63",
      address: "H 1A, 37, H Block, Sector 63, Noida, Uttar Pradesh 201309",
      contact: "info@karanfertility.com",
      phone: "+91-9355002341",
      mapLink: "https://maps.app.goo.gl/NMCbshKDzXTFWfDn7"
    },
    {
      name: "Noida 104",
      address: "HA 103A, First Floor, Sector 104, Noida, Uttar Pradesh 201304",
      contact: "info@karanfertility.com",
      phone: "+91-7669381406",
      mapLink: "https://maps.app.goo.gl/NdWScqhK5Vh7zcDL7"
    },
    {
      name: "Raj Nagar, Ghaziabad",
      address: "District Centre, RDC, Sector 15, Sector 10, Raj Nagar, Ghaziabad, Uttar Pradesh 201002",
      contact: "info@karanfertility.com",
      phone: "+91-9355002672",
      mapLink: "https://maps.app.goo.gl/RHioo4zugJBjgbFC9"
    },
    {
      name: "Gaur City",
      address: "Mahagun Mart Mall, FF - 133B, Gaur City 2, Greater Noida, Ghaziabad, Uttar Pradesh 201009",
      contact: "info@karanfertility.com",
      phone: "+91-9355002668",
      mapLink: "https://maps.app.goo.gl/ix1J1CWDw2FmYkH96"
    },
    {
      name: "Indirapuram",
      address: "GF-01, 698, Niti Khand I, Indirapuram, Ghaziabad, Uttar Pradesh 201014",
      contact: "info@karanfertility.com",
      phone: "+91-9355002671",
      mapLink: "https://maps.app.goo.gl/kqH2PUx42bmufdzh7"
    }
  ];

  return (
    <section className="py-24 px-6 bg-rose-soft/20 dark:bg-background-dark">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16 text-center">
            <h2 className="text-4xl font-black text-navy-deep dark:text-white mb-4">Our Fertility Clinics in Delhi NCR</h2>
             <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
                Visit us at your nearest center for world-class fertility care.
            </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {clinics.map((clinic, index) => (
            <div key={index} className="bg-white dark:bg-slate-800 p-8 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-700 hover:shadow-xl hover:border-primary/30 transition-all group">
              <div className="flex items-center gap-4 mb-6">
                 <div className="size-12 rounded-full bg-rose-50 dark:bg-rose-900/20 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                    <span className="material-symbols-outlined">location_on</span>
                 </div>
                 <h3 className="text-xl font-bold text-navy-deep dark:text-white">{clinic.name}</h3>
              </div>
              
              <p className="text-slate-500 mb-6 leading-relaxed h-16">{clinic.address}</p>
              
              <ul className="flex flex-col gap-3 mb-8">
                  <li className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-300">
                     <span className="material-symbols-outlined text-primary text-lg">mail</span>
                     <a href={`mailto:${clinic.contact}`} className="hover:text-primary transition-colors">{clinic.contact}</a>
                  </li>
                   <li className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-300">
                     <span className="material-symbols-outlined text-primary text-lg">call</span>
                     <a href={`tel:${clinic.phone}`} className="hover:text-primary transition-colors">{clinic.phone}</a>
                  </li>
              </ul>
              
              <div className="flex gap-4">
                  <a href={clinic.mapLink} target="_blank" rel="noopener noreferrer" className="flex-1 flex items-center justify-center gap-2 border border-slate-200 dark:border-slate-700 py-3 rounded-lg text-sm font-bold text-navy-deep dark:text-white hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors">
                      <span className="material-symbols-outlined text-lg">directions</span>
                      Direction
                  </a>
                   <button className="flex-1 bg-primary text-navy-deep py-3 rounded-lg text-sm font-bold hover:brightness-110 transition-colors shadow-lg shadow-primary/10">
                      Book Now
                  </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
