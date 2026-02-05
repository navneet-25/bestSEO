import Image from 'next/image';

export default function Hero() {
  return (
    <section className="relative w-full min-h-[600px] flex items-center bg-gray-100 dark:bg-gray-900">
      {/* Background Image Placeholder */}
      <div className="absolute inset-0 z-0">
        <div className="relative w-full h-full">
            <img 
                src="https://crystaivf.com/_next/image?url=https%3A%2F%2Fcrysta-backend.s3.amazonaws.com%2Fmedia%2Finvoice_file%2Fwebsite%2Fcentre%2Fcity%2Fdelhi_1.webp&w=1920&q=75" 
                alt="Crysta IVF Center" 
                className="w-full h-full object-cover"
            />
            {/* Overlay */}
            <div className="absolute inset-0 bg-black/40"></div>
        </div>
      </div>

      <div className="container mx-auto px-4 z-10 py-12">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8">
            {/* Left Content (Mobile usually shows form first or banner text) - Keeping standard hero text here for SEO/Context if needed, mostly hidden in original or part of banner */}
            <div className="hidden lg:block lg:w-1/2">
                {/* Spacer or additional hero content if needed */}
            </div>

            {/* Right Content - Form */}
            <div className="w-full lg:w-1/3 ml-auto">
              <div className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm p-6 rounded-lg shadow-xl border-t-4 border-brand-pink">
                 <div className="text-center mb-6">
                    <div className="inline-block bg-brand-pink text-white rounded-full p-2 mb-2">
                        <span className="material-symbols-outlined">arrow_downward</span>
                    </div>
                    <h3 className="text-xl font-bold text-gray-800 dark:text-white">Book Free IVF Consultation</h3>
                 </div>

                 <form className="flex flex-col gap-4">
                    <input type="text" placeholder="Name" className="w-full px-4 py-3 border border-gray-300 rounded focus:outline-brand-pink bg-white dark:bg-gray-700 dark:border-gray-600" />
                    
                    <div className="flex gap-2">
                        <select className="px-2 py-3 border border-gray-300 rounded w-24 bg-white dark:bg-gray-700 dark:border-gray-600">
                            <option value="+91">+91</option>
                            <option value="+1">+1</option>
                            <option value="+44">+44</option>
                        </select>
                        <input type="tel" placeholder="Mobile Number" className="w-full px-4 py-3 border border-gray-300 rounded focus:outline-brand-pink bg-white dark:bg-gray-700 dark:border-gray-600" />
                    </div>

                    <input type="email" placeholder="Email (Optional)" className="w-full px-4 py-3 border border-gray-300 rounded focus:outline-brand-pink bg-white dark:bg-gray-700 dark:border-gray-600" />
                    
                    <textarea placeholder="Message (Optional)" rows={3} className="w-full px-4 py-3 border border-gray-300 rounded focus:outline-brand-pink bg-white dark:bg-gray-700 dark:border-gray-600"></textarea>

                    <button type="button" className="w-full bg-brand-pink text-white font-bold py-3 rounded hover:bg-opacity-90 transition-all shadow-md mt-2">
                        Get a Call Back
                    </button>
                 </form>
              </div>
            </div>
        </div>
      </div>
    </section>
  );
}
