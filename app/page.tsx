import Header from "@/components/Header";
import Hero from "@/components/Hero";
import HomeAbout from "@/components/HomeAbout";
import HomePrograms from "@/components/HomePrograms";
import HomeAdmissions from "@/components/HomeAdmissions";
import HomeNews from "@/components/HomeNews";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <HomeAbout />
      <HomePrograms />
      <HomeAdmissions />
      <HomeNews />
      <Footer />
    </main>
  );
}
