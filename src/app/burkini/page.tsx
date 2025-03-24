'use client';
import React from 'react';
import Header from "@/components/Header";
import BannerSlider from "@/components/burkini/BannerSlider";
import NewsSection from '@/components/NewsSection';
import ParallaxSection from "@/components/wedding/ParallaxSection";
import Footer from "@/components/Footer"
import StorySlider from '@/components/wedding/Storyslider';

export default function Home() {
  return (
    <div>
      <Header />
      <BannerSlider />
      <StorySlider/>
      <ParallaxSection/>
      <NewsSection/>
      <Footer/>
    </div>
  );
}
