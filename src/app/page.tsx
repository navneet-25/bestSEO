import Header from "@/components/Header";
import Hero from "@/components/Hero";
import WhyChooseUs from "@/components/WhyChooseUs";
import Doctors from "@/components/Doctors";
import InfertilityCauses from "@/components/InfertilityCauses";
import Clinics from "@/components/Clinics";
import Testimonials from "@/components/Testimonials";
import AppointmentForm from "@/components/AppointmentForm";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main className="min-h-screen">
        <Hero />
        <WhyChooseUs />
        <Doctors />
        <InfertilityCauses />
        <Clinics />
        <Testimonials />
        <AppointmentForm />
        <Footer />
      </main>
    </>
  );
}
