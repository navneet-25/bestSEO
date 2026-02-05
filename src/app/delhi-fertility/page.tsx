import Header from "@/components/delhi-fertility/Header";
import Hero from "@/components/delhi-fertility/Hero";
import Stats from "@/components/delhi-fertility/Stats";
import Reviews from "@/components/delhi-fertility/Reviews";
import Treatments from "@/components/delhi-fertility/Treatments";
import SuccessStories from "@/components/delhi-fertility/SuccessStories";
import Doctors from "@/components/delhi-fertility/Doctors";
import Location from "@/components/delhi-fertility/Location";
import Footer from "@/components/delhi-fertility/Footer";

export default function DelhiFertilityPage() {
  return (
    <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 font-display">
      <Header />
      <main className="flex-1">
        <Hero />
        <Stats />
        <Reviews />
        <Treatments />
        <SuccessStories />
        <Doctors />
        <Location />
      </main>
      <Footer />
    </div>
  );
}
