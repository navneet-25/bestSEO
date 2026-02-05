export default function Doctors() {
  const doctors = [
    {
      name: "Dr. Aarthi Mani",
      role: "IVF Specialist",
      exp: "16+ Years Experience",
      qual: "MBBS, MS - Obstetrics & Gynaecology, Infertility Specialist",
      img: "https://www.zeevafertility.com/wp-content/themes/neresa-wp/temp-assets/ivf-center-delhi-assets/images/dr-aarthi.png",
    },
    {
      name: "Dr. Deeksha Tyagi",
      role: "Imaging Expert",
      exp: "28+ Years Experience",
      qual: "Associate Consultant & IVF Imaging Expert",
      img: "https://www.zeevafertility.com/wp-content/themes/neresa-wp/temp-assets/ivf-center-delhi-assets/images/dr-deeksha.png",
    },
    {
      name: "Dr. Meeta Airen",
      role: "IVF Specialist",
      exp: "20+ Years Experience",
      qual: "MBBS, DNB (OBS & GYN), MNAMS",
      img: "https://www.zeevafertility.com/wp-content/themes/neresa-wp/temp-assets/ivf-center-delhi-assets/images/dr-meeta.png",
    }
  ];

  return (
    <section className="py-24 px-6 bg-slate-50 dark:bg-navy-deep/20">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-black text-navy-deep dark:text-white">Best IVF Doctors in Delhi NCR</h2>
          <p className="text-slate-500 mt-4 max-w-3xl mx-auto">
            Finding the best IVF doctor in Delhi is a critical step in your fertility journey. At <strong>Karan Fertility</strong>, we are proud to have a team of highly experienced and compassionate fertility specialists who are recognized leaders in the field of reproductive medicine.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {doctors.map((doc, index) => (
            <div key={index} className="flex flex-col items-center text-center group bg-white dark:bg-slate-800 p-6 rounded-3xl shadow-lg border border-slate-100 dark:border-slate-700 hover:shadow-xl transition-all">
              <div className="w-48 h-48 rounded-full border-4 border-primary/20 p-1 mb-6 relative overflow-hidden">
                <img 
                  src={doc.img} 
                  alt={doc.name} 
                  className="w-full h-full object-cover rounded-full group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <h4 className="text-2xl font-bold text-navy-deep dark:text-white">{doc.name}</h4>
              <p className="text-primary font-bold text-sm uppercase tracking-widest mt-1">{doc.role}</p>
              <p className="text-slate-400 text-xs font-semibold uppercase mt-1 mb-3">{doc.exp}</p>
              <p className="text-slate-500 mt-2 text-sm">{doc.qual}</p>
              
               <button className="mt-6 bg-navy-deep text-white px-6 py-2 rounded-full text-sm font-bold hover:opacity-90 transition-all cursor-pointer">
                Book Appointment
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
