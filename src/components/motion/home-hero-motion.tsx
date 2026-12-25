"use client";

import { ScrollParallaxFrame } from "./scroll-parallax-frame";
import { ScrollReveal } from "./scroll-reveal";
import type { ReactNode } from "react";

type HomeHeroMotionProps = {
  intro: ReactNode;
  portrait: ReactNode;
  courtImage: ReactNode;
};

export function HomeHeroMotion({
  intro,
  portrait,
  courtImage,
}: HomeHeroMotionProps) {
  return (
    <>
      <ScrollReveal>{intro}</ScrollReveal>
      <ScrollParallaxFrame className="mx-auto mt-12 aspect-[3/4] w-full max-w-sm rounded-3xl bg-apple-muted shadow-sm ring-1 ring-black/5 md:mt-16">
        {portrait}
      </ScrollParallaxFrame>
      <ScrollParallaxFrame className="mx-auto mt-6 aspect-[16/9] max-w-[1080px] rounded-3xl bg-apple-muted md:mt-8">
        {courtImage}
      </ScrollParallaxFrame>
    </>
  );
}
