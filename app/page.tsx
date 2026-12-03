import HomeHero from "@/sections/home/HomeHero";
import HomeAbout from "@/sections/home/HomeAbout";
import HomeWelcome from "@/sections/home/HomeWelcome";
import HomePhilosophy from "@/sections/home/HomePhilosophy";
import HomeStats from "@/sections/home/HomeStats";
import HomeWellness from "@/sections/home/HomeWellness";
import HomeMeditation from "@/sections/home/HomeMeditation";
import HomeRamayana from "@/sections/home/HomeRamayana";
import HomeFacilities from "@/sections/home/HomeFacilities";
import HomeNotices from "@/sections/home/HomeNotices";
import HomeGallery from "@/sections/home/HomeGallery";
import HomeTestimonials from "@/sections/home/HomeTestimonials";
import HomeAdmissionCTA from "@/sections/home/HomeAdmissionCTA";
import { getGalleryManifest } from "@/lib/gallery";

// Server component — fetch gallery data once and pass down
export default function HomePage() {
  const galleryPhotos = getGalleryManifest();

  return (
    <>
      <HomeHero />
      <HomeAbout />
      <HomeStats />
      <HomeWelcome />
      <HomePhilosophy />
      <HomeWellness />
      <HomeMeditation />
      <HomeRamayana />
      <HomeFacilities />
      <HomeNotices />
      <HomeGallery photos={galleryPhotos} />
      <HomeTestimonials />
      <HomeAdmissionCTA />
    </>
  );
}
