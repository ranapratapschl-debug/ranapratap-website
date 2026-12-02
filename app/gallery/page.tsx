import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import GalleryClient from "./GalleryClient";
import { getGalleryManifest } from "@/lib/gallery";
import { GALLERY_CATEGORIES } from "@/lib/data";

export const metadata: Metadata = {
  title: "Photo Gallery",
  description:
    "A visual journey through school life at Rana Pratap Higher Secondary School — events, celebrations, sports, meditation and more.",
};

export default function GalleryPage() {
  const photos = getGalleryManifest();

  return (
    <>
      <PageHero
        eyebrow="Photo Gallery"
        title="A Year in Photographs"
        subtitle={`${photos.length} photographs capturing the spirit of learning, celebration and community.`}
        crumbs={[{ label: "Photo Gallery" }]}
      />

      <GalleryClient photos={photos} categories={GALLERY_CATEGORIES} />
    </>
  );
}
