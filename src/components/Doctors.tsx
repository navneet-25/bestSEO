import React from 'react';

export default function Doctors() {
  return (
    <section className="py-16 bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 border-brand-pink border p-4 max-w-xl mx-auto rounded-lg">
          <h2 className="text-3xl font-bold text-gray-800 dark:text-white">
            Meet our <span className="text-gray-500">IVF Doctors</span>
          </h2>
        </div>

        {/* Dr. Vikram Gupta */}
        <div className="flex flex-col md:flex-row gap-8 items-start mb-16 max-w-5xl mx-auto">
           <div className="w-full md:w-1/3 aspect-video bg-gray-300 rounded-lg flex items-center justify-center shadow-md overflow-hidden relative">
             <img src="https://img.freepik.com/free-photo/portrait-successful-mid-adult-doctor-with-arms-crossed_1262-12865.jpg?t=st=1710000000~exp=1710003600~hmac=xyz" alt="Dr. Vikram Gupta" className="w-full h-full object-cover" />
           </div>
           <div className="w-full md:w-2/3">
             <h3 className="text-2xl font-bold text-brand-pink mb-2">Dr. Vikram Gupta</h3>
             <p className="font-serif italic text-gray-600 mb-4">Medical Director & IVF Specialist<br/>Member of Royal College of Obs and Gynae (MRCOG), UK</p>
             <p className="text-gray-700 dark:text-gray-300 mb-4 leading-relaxed">
               Leading fertility specialist with 25+ years of experience. Dr. Vikram is a gynaecologist specializing in IVF, Infertility & Laparoscopy.
             </p>
             <ul className="list-disc pl-5 space-y-2 text-gray-700 dark:text-gray-300">
               <li>Treating Male & Female Infertility conditions</li>
               <li>Gynae Laparoscopy (Keyhole Surgeries)</li>
               <li>Managing high-risk pregnancies</li>
               <li>Delivering highest success rates with self-cycles</li>
               <li>More than 15,000 babies born, 50,000+ satisfied patients</li>
             </ul>
             <button className="mt-6 px-6 py-2 bg-brand-pink text-white rounded-full shadow-lg hover:bg-opacity-90 font-bold flex items-center gap-2">
                Connect
             </button>
           </div>
        </div>

        <hr className="border-gray-300 dark:border-gray-700 my-12" />

         {/* Dr. Garima Sharma */}
         <div className="flex flex-col md:flex-row gap-8 items-start mb-16 max-w-5xl mx-auto">
           <div className="w-full md:w-1/3 order-1 md:order-2 aspect-video bg-gray-300 rounded-lg flex items-center justify-center shadow-md overflow-hidden relative">
              <img src="https://img.freepik.com/free-photo/woman-doctor-wearing-lab-coat-with-stethoscope-isolated_1303-29791.jpg?t=st=1710000000~exp=1710003600~hmac=xyz" alt="Dr. Garima Sharma" className="w-full h-full object-cover" />
           </div>
           <div className="w-full md:w-2/3 order-2 md:order-1">
             <h3 className="text-2xl font-bold text-brand-pink mb-2">Dr. Garima Sharma</h3>
             <p className="font-serif italic text-gray-600 mb-4">IVF Consultant & In Charge (Janakpuri)<br/>FNB in Reproductive Medicine from Maulana Azad Medical College</p>
             <ul className="list-disc pl-5 space-y-2 text-gray-700 dark:text-gray-300">
               <li>Highly skilled in assisted reproductive procedures</li>
               <li>Expert in managing complex medical problems like PCOS, endometriosis</li>
               <li>Has keen interest in research and authored multiple articles</li>
               <li>Helped over 1000 couples realize their dream of parenthood</li>
             </ul>
             <button className="mt-6 px-6 py-2 bg-brand-pink text-white rounded-full shadow-lg hover:bg-opacity-90 font-bold flex items-center gap-2">
                Connect
             </button>
           </div>
        </div>
        
        <hr className="border-gray-300 dark:border-gray-700 my-12" />

         {/* Dr. Meenakshi Arya */}
         <div className="flex flex-col md:flex-row gap-8 items-start max-w-5xl mx-auto">
           <div className="w-full md:w-1/3 aspect-[3/4] bg-gray-300 rounded-lg flex items-center justify-center shadow-md mx-auto md:mx-0 max-w-[200px] overflow-hidden relative">
              <img src="https://img.freepik.com/free-photo/pleased-young-female-doctor-wearing-medical-robe-stethoscope-around-neck-standing-with-closed-posture_409827-254.jpg" alt="Dr. Meenakshi Arya" className="w-full h-full object-cover" />
           </div>
           <div className="w-full md:w-2/3">
             <h3 className="text-2xl font-bold text-brand-pink mb-2">Dr. Meenakshi Arya</h3>
             <p className="font-serif italic text-gray-600 mb-4">Consultant and In charge Meerut</p>
             <ul className="list-disc pl-5 space-y-2 text-gray-700 dark:text-gray-300">
               <li>Specialist in gynaecology & obstetrics and reproductive medicine</li>
               <li>Trusted medical professional with 18 years of experience</li>
               <li>Specialises in exceptional healthcare services for women of all ages</li>
               <li>Comprehensive gynaecological care and antenatal care</li>
             </ul>
             <button className="mt-6 px-6 py-2 bg-brand-pink text-white rounded-full shadow-lg hover:bg-opacity-90 font-bold flex items-center gap-2">
                Connect
             </button>
           </div>
        </div>

      </div>
    </section>
  );
}
