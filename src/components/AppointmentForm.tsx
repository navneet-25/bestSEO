import React from 'react';

export default function AppointmentForm() {
  return (
    <section className="py-16 bg-white dark:bg-background-dark">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 border-brand-pink border p-4 max-w-xl mx-auto rounded-lg">
          <h2 className="text-3xl font-bold text-gray-800 dark:text-white">
            Book An <span className="text-gray-500">Appointment</span>
          </h2>
        </div>

        <div className="max-w-4xl mx-auto bg-gray-50 dark:bg-gray-800 p-8 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700">
          <form className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex flex-col gap-2">
              <label htmlFor="name" className="font-bold text-gray-700 dark:text-gray-300">Name</label>
              <input type="text" id="name" className="px-4 py-3 border border-gray-300 rounded focus:outline-brand-pink bg-white dark:bg-gray-700 dark:border-gray-600" required />
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="phone" className="font-bold text-gray-700 dark:text-gray-300">Mobile</label>
              <div className="flex gap-2">
                  <select className="px-2 py-3 border border-gray-300 rounded w-24 bg-white dark:bg-gray-700 dark:border-gray-600">
                      <option value="+91">+91</option>
                  </select>
                  <input type="tel" id="phone" className="w-full px-4 py-3 border border-gray-300 rounded focus:outline-brand-pink bg-white dark:bg-gray-700 dark:border-gray-600" required />
              </div>
            </div>

            <div className="md:col-span-2 flex flex-col gap-2">
               <label htmlFor="message" className="font-bold text-gray-700 dark:text-gray-300">Message</label>
               <textarea id="message" rows={4} className="px-4 py-3 border border-gray-300 rounded focus:outline-brand-pink bg-white dark:bg-gray-700 dark:border-gray-600"></textarea>
            </div>

            <div className="md:col-span-2 text-center mt-4">
               <button type="submit" className="px-8 py-3 bg-brand-pink text-white font-bold rounded-full hover:bg-opacity-90 transition-all shadow-lg hover:shadow-xl">
                 Book Free Consultation
               </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
