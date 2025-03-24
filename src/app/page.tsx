'use client';

import Header from "@/components/Header";
import BannerSlider from "@/components/BannerSlider";
import CategorySection from "@/components/CategorySection";
import ParallaxSection from "@/components/ParallaxSection";
import StoreSection from "@/components/StoreSection";
import Footer from "@/components/Footer"

export default function Home() {
  return (
    <div>
      <Header />
      <BannerSlider />
      <CategorySection/>
      <ParallaxSection/>
      <StoreSection/>
      <Footer/>
    </div>
  );
}
