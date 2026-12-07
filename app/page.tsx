import HomeHero from "@/sections/home/HomeHero";
import HomeAbout from "@/sections/home/HomeAbout";
import HomeFounder from "@/sections/home/HomeFounder";
import HomeMentors from "@/sections/home/HomeMentors";
import HomeStats from "@/sections/home/HomeStats";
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
      <HomeFounder />
      <HomeMentors />
      <HomeNotices />
      <HomeRamayana />
      <HomeFacilities />
      <HomeGallery photos={galleryPhotos} />
      <HomeTestimonials />
      <HomeAdmissionCTA />
    </>
  );
}
