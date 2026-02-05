import React from 'react';

export default function InfertilityCauses() {
  const femaleCauses = [
    "Low Ovarian Reserve",
    "Poor Quality of Eggs",
    "Advanced Age",
    "PCOS",
    "Endometriosis",
    "Tubal Factors",
    "Recurrent Miscarriages",
    "Irregular Menstrual Cycle",
    "Certain Fibroids",
    "Weight Issues"
  ];

  const maleCauses = [
    "Poor Semen Quality",
    "Azoospermia - Nil Count",
    "Obstructive Azoospermia",
    "Non-obstructive Azoospermia",
    "Hormonal Problems",
    "Erectile Dysfunction",
    "Retrograde Ejaculation",
    "Varicocele",
    "Smoking, Pollution, Stress"
  ];

  return (
    <section className="py-16 bg-gradient-to-br from-gray-900 to-gray-800 text-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 border border-white/20 p-4 max-w-xl mx-auto rounded-lg backdrop-blur-sm">
          <h2 className="text-3xl font-bold">
            Common Causes of <span className="text-brand-pink-light">Infertility</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {/* Female Infertility */}
          <div className="bg-white/5 p-8 rounded-2xl border border-white/10 hover:border-brand-pink/50 transition-colors">
            <h3 className="text-2xl font-bold mb-6 text-brand-pink-light border-b border-white/10 pb-4">Female Infertility</h3>
            <ul className="space-y-3">
              {femaleCauses.map((cause, index) => (
                <li key={index} className="flex items-center gap-3 text-gray-300">
                  <span className="material-symbols-outlined text-brand-pink text-sm">check_circle</span>
                  {cause}
                </li>
              ))}
            </ul>
          </div>

          {/* Male Infertility */}
          <div className="bg-white/5 p-8 rounded-2xl border border-white/10 hover:border-brand-pink/50 transition-colors">
            <h3 className="text-2xl font-bold mb-6 text-brand-pink-light border-b border-white/10 pb-4">Male Infertility</h3>
            <ul className="space-y-3">
               {maleCauses.map((cause, index) => (
                <li key={index} className="flex items-center gap-3 text-gray-300">
                  <span className="material-symbols-outlined text-brand-pink text-sm">check_circle</span>
                  {cause}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
