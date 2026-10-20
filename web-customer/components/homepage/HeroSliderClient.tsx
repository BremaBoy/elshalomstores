"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay, EffectFade } from "swiper/modules";
import type { HeroSlide } from "@/products/getHomepageData";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/effect-fade";

const campaignSlides: HeroSlide[] = [
  {
    id: "five-years-of-grace",
    title: "Five years of grace",
    image_url: "/promos/hero/five-years-of-grace.jpeg",
  },
  {
    id: "cook-more-worry-less",
    title: "Cook more, worry less",
    image_url: "/promos/hero/cook-more-worry-less.jpeg",
  },
  /* {
    id: "website-launch",
    title: "Elshalomstores website launch",
    image_url: "/promos/hero/website-launch.jpeg",
  }, */
];

// Keep the earlier gift image and remove the two previous slides shown in the
// latest review (the lifestyle and clothing-store images).
const giftSlide: HeroSlide[] = [
  {
    id: "gift-worthy",
    title: "Gift-worthy finds for every kind of moment.",
    subtitle: "Thoughtful picks that feel special, useful, and easy to love.",
    image_url: "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?q=85&w=1600&auto=format&fit=crop",
    link: "/shop?category=gifts",
    badge: "Made for giving",
    cta_text: "Shop gifts",
  },
];

/* Removed previous hero images — kept for easy restoration.
const removedPreviousHeroSlides: HeroSlide[] = [
  {
    id: "elshalom-edit",
    title: "Good things, chosen for real life.",
    subtitle: "Useful finds, everyday essentials, and thoughtful gifts without the endless scrolling.",
    image_url: "/elshalom-og.png",
    link: "/shop",
    badge: "The Elshalom edit",
    cta_text: "Shop the collection",
  },
  {
    id: "home-refresh",
    title: "Small upgrades. Better everyday living.",
    subtitle: "Discover practical homeware and feel-good essentials selected with care.",
    image_url: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=85&w=1600",
    link: "/shop?category=home-decor",
    badge: "For home and beyond",
    cta_text: "Discover home finds",
  },
];
*/

const heroSlides = [...campaignSlides, ...giftSlide];

export const HeroSliderClient = () => {
  const slides = heroSlides;
  const hasMultipleSlides = slides.length > 1;

  return (
    <div className="marketplace-hero-frame relative aspect-[1280/1059] w-full overflow-hidden rounded-[2rem] border border-border bg-primary shadow-[0_22px_60px_rgba(116,81,143,0.2)] min-[700px]:aspect-auto min-[700px]:h-[520px]">
      <Swiper
        modules={[Pagination, Autoplay, EffectFade]}
        pagination={{ clickable: true, el: ".marketplace-hero-pagination" }}
        autoplay={hasMultipleSlides ? { delay: 5000, disableOnInteraction: false, pauseOnMouseEnter: false } : false}
        speed={700}
        effect="fade"
        loop={hasMultipleSlides}
        className="h-full w-full"
      >
        {slides.map((slide, index) => (
          <SwiperSlide key={slide.id}>
            <div className="relative h-full w-full">
              <Image
                src={slide.image_url}
                alt={slide.title}
                fill
                priority={index === 0}
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 58vw"
              />
              {slide.id === "gift-worthy" && (
                <>
                  <div className="absolute inset-0 bg-gradient-to-r from-cream via-cream/90 to-transparent" />
                  <div className="absolute inset-y-0 left-0 z-10 flex w-[62%] flex-col justify-center px-5 py-8 text-text-primary sm:px-10 min-[700px]:w-[55%] min-[700px]:px-12">
                    <p className="text-[10px] font-black uppercase tracking-[0.2em] text-primary sm:text-xs">
                      ✨ My first choice
                    </p>
                    <h1 className="mt-3 text-2xl font-black leading-[0.95] tracking-[-0.04em] sm:text-4xl min-[700px]:text-3xl xl:text-5xl">
                      ELEVATE EVERYDAY LIVING
                    </h1>
                    <p className="mt-3 max-w-md text-xs leading-5 text-text-secondary sm:text-sm sm:leading-6">
                      Beautiful finds for your home, kitchen &amp; every special moment.
                    </p>
                    <Link
                      href="/shop"
                      className="mt-5 inline-flex h-10 w-fit items-center gap-2 rounded-xl bg-primary px-4 text-[10px] font-black uppercase tracking-[0.14em] text-white transition hover:bg-primary/90 sm:h-11 sm:px-5"
                    >
                      Shop Now <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                    <p className="mt-4 text-[8px] font-bold uppercase tracking-[0.12em] text-text-secondary sm:text-[10px]">
                      Kitchen • Home Essentials • Gifts • Scents &amp; Oils
                    </p>
                  </div>
                </>
              )}
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      <div className="marketplace-hero-pagination absolute bottom-5 left-7 z-20 hidden !w-auto items-center gap-2 min-[700px]:!flex min-[700px]:left-10" />
    </div>
  );
};
