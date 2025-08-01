import Image from "next/image";
import Navbar from './components/navbar/navbar'
import Hero from './components/hero/hero'
import './components/mini-services/miniservices'
import { MiniServices } from "./components/mini-services/miniservices";
import { CelebrationBanner } from "./components/cb-banner/celebration";
import LatestProjects from "./components/latest-projects/projects";
import {WhyKineticKube} from "./components/why-banner/Why";
import ProcessStep from "./components/proces-step-comp/procestepsss";
import Testimonials from "./components/testimonials/testimonial";
import BlogSection from "./components/blogs/blossec";
import CTAConnect from "./components/ctaconnects/ctaconnects";
import Footer from "./components/footer/footer"

export default function Home() {
  return (
    <>
    <Navbar />
    <Hero />
    <MiniServices/>
    <CelebrationBanner />
    <LatestProjects />
    <WhyKineticKube />
    <ProcessStep />
    <Testimonials />
      <BlogSection />
      <CTAConnect />
      <Footer />
    </>

  )
}
