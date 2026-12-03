import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import type { GalleryPhoto } from "@/lib/gallery";

interface Props {
  photos: GalleryPhoto[];
}

export default function HomeGallery({ photos }: Props) {
  const preview = photos.slice(0, 9);

  return (
    <section className="section-padding bg-[#FAF7F0]">
      <div className="container-custom">
        <SectionHeading
          eyebrow="Photo Gallery"
          title="A Glimpse Into School Life"
          subtitle="Moments of learning, celebration, creativity and togetherness from across the year."
        />

        <div className="grid grid-cols-2 md:grid-cols-3 gap-2 sm:gap-3 auto-rows-[120px] sm:auto-rows-[160px]">
          {preview.map((photo, i) => (
            <div
              key={photo.id}
              className={`relative overflow-hidden rounded-xl group ${
                i === 0 ? "col-span-2 row-span-2 md:col-span-1" : ""
              }`}
              style={{ background: "linear-gradient(135deg, #315C46 0%, #142B4A 100%)" }}
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes={i === 0 ? "(max-width: 768px) 100vw, 33vw" : "(max-width: 768px) 50vw, 33vw"}
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                <div className="absolute bottom-3 left-3">
                  <span className="text-white text-xs font-medium capitalize">
                    {photo.category.replace(/-/g, " ")}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-8">
          <Link href="/gallery" className="btn-outline">
            View Full Gallery <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
