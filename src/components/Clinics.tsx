import React from 'react';

export default function Clinics() {
  return (
    <section className="py-16 bg-white dark:bg-background-dark">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 border-brand-pink border p-4 max-w-xl mx-auto rounded-lg">
          <h2 className="text-3xl font-bold text-gray-800 dark:text-white">
            Crysta IVF <span className="text-brand-pink">Clinics</span>
          </h2>
        </div>

        <div className="text-center max-w-4xl mx-auto mb-16 text-gray-600 dark:text-gray-300 leading-relaxed">
          <p>
            We understand that couples look for reliable and high-quality IVF clinics in their journey of parenthood. 
            Crysta IVF has been living up to the expectations of thousands of couples over the past few years while serving as one of the best IVF clinics in Delhi NCR.
            With our centers located across key cities, we deliver the most honest IVF treatments with utmost transparency.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
           <div className="aspect-square bg-gray-200 rounded-lg overflow-hidden relative group">
                <img src="https://content3.jdmagicbox.com/v2/comp/kolkata/y3/033pxx33.xx33.231201170836.q9y3/catalogue/crysta-ivf-kolkata-fertility-centres-1ykwgr1d7x.jpg" alt="Clinic 1" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-all"></div>
           </div>
           <div className="aspect-square bg-gray-200 rounded-lg overflow-hidden relative group">
                <img src="https://content3.jdmagicbox.com/v2/comp/kolkata/y3/033pxx33.xx33.231201170836.q9y3/catalogue/crysta-ivf-kolkata-fertility-centres-zuegadzcwy.jpg" alt="Clinic 2" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-all"></div>
           </div>
           <div className="aspect-square bg-gray-200 rounded-lg overflow-hidden relative group">
                <img src="https://cdn.expresshealthcare.in/wp-content/uploads/2021/06/24125000/Crysta-IVF-centre.jpg" alt="Clinic 3" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-all"></div>
           </div>
           <div className="aspect-square bg-gray-200 rounded-lg overflow-hidden relative group">
                <img src="https://static.where-e.com/India/Crysta-Ivf-Fertility-Centre-Best-Ivf-Center-In-Pune-Maharashtra_2bf2e1bab07c7819f51d32f30a57e820.jpg" alt="Clinic 4" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-all"></div>
           </div>
        </div>

        {/* CTAs */}
        <div className="grid md:grid-cols-3 gap-6">
           <div className="bg-brand-pink p-8 text-center rounded-lg shadow-lg hover:shadow-xl transition-shadow">
             <h4 className="text-xl font-bold text-white mb-4">Need to discuss<br/>your infertility case?</h4>
             <a href="tel:9990044555" className="inline-block px-6 py-2 bg-white text-brand-pink font-bold rounded-full hover:bg-gray-100 transition-colors">
               09990044555
             </a>
           </div>

           <div className="bg-brand-pink p-8 text-center rounded-lg shadow-lg hover:shadow-xl transition-shadow">
             <h4 className="text-xl font-bold text-white mb-4">Previously<br/>failed IVF cycle?</h4>
             <a href="tel:9990044555" className="inline-block px-6 py-2 bg-white text-brand-pink font-bold rounded-full hover:bg-gray-100 transition-colors">
               Talk to our Counsellor
             </a>
           </div>

           <div className="bg-brand-pink p-8 text-center rounded-lg shadow-lg hover:shadow-xl transition-shadow">
             <h4 className="text-xl font-bold text-white mb-4">Want your baby with<br/>self-cycle?</h4>
             <a href="tel:9990044555" className="inline-block px-6 py-2 bg-white text-brand-pink font-bold rounded-full hover:bg-gray-100 transition-colors">
               Talk to our Expert
             </a>
           </div>
        </div>
      </div>
    </section>
  );
}
