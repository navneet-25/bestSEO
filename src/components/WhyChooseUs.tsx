import React from 'react';

export default function WhyChooseUs() {
  const features = [
    {
      icon: "trophy", 
      title: "Most Awarded IVF Clinic",
      description: "Recognized excellence in fertility treatments across North India."
    },
    {
      icon: "percent",
      title: "Nearly 90% Success Rate", 
      description: "Consistently high success rates helping couples achieve parenthood."
    },
    {
      icon: "groups",
      title: "Expert Team",
      description: "6 IVF specialists with 35+ years of cumulative experience."
    },
    {
        icon: "egg_alt",
        title: "High Success with Own Eggs",
        description: "Specialized protocols to maximize success with your own gametes."
    },
    {
        icon: "currency_rupee",
        title: "Affordable Pricing",
        description: "Transparent and affordable packages for all treatments."
    },
    {
        icon: "child_care",
        title: "Take Home Baby",
        description: "Our goal is not just a positive test, but a healthy baby in your arms."
    }
  ];

  return (
    <section className="py-16 bg-white dark:bg-background-dark">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 border-brand-pink border p-4 max-w-2xl mx-auto rounded-lg">
          <h2 className="text-3xl font-bold text-gray-800 dark:text-white">
            Why Choose <span className="text-brand-pink">Crysta IVF</span>
          </h2>
        </div>

        <div className="text-center mb-12 max-w-4xl mx-auto text-gray-600 dark:text-gray-300">
          <p>
            Crysta IVF Fertility Center is a brainchild of Dr. Vikram Gupta. We exist with the sole aim of spreading happiness in every home. 
            We understand the challenges couples face and offer personalized fertility care plans. 
            Dr. Vikram Gupta is one of the best infertility specialists, dedicated to helping you achieve your fertility dreams.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div key={index} className={`flex items-center p-6 gap-4 border border-gray-100 dark:border-gray-700 ${index % 2 === 0 ? 'bg-custom-grey-light dark:bg-gray-800' : 'bg-custom-grey-dark dark:bg-gray-900'}`}>
              <div className="min-w-[60px] h-[60px] bg-white rounded-full flex items-center justify-center shadow-sm text-brand-pink">
                <span className="material-symbols-outlined text-3xl">{feature.icon}</span>
              </div>
              <div className="text-left">
                <h3 className="font-bold text-lg text-gray-800 dark:text-gray-100">{feature.title}</h3>
                {/* <p className="text-sm text-gray-500">{feature.description}</p> */} 
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
