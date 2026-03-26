import "@/styles/main.scss";
import { Cases } from "@/widgets/Cases";
import Contacts from "@/widgets/Contacts";
import DebtSection from "@/widgets/DebtSection";
import FastSale from "@/widgets/FastSale";
import Footer from "@/widgets/Footer";
import Header from "@/widgets/Header";
import ObjectAnalyze from "@/widgets/ObjectAnalyze";
import PriceGeneration from "@/widgets/PriceGeneration";
import { ReleasedProjects } from "@/widgets/ReleasedProjects";
import WhyUs from "@/widgets/WhyUs";
import YoutubeChannel from "@/widgets/YoutubeChannel";

export default function Home() {
  return (
    <div className="root">
      <Header />
      <main>
        <FastSale />
        <ObjectAnalyze />
        <PriceGeneration />
        <DebtSection />
        <Cases />
        <ReleasedProjects />
        <WhyUs />
        <YoutubeChannel />
        <Contacts />
      </main>
      <Footer />
    </div>
  );
}