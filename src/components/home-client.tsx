"use client";

import dynamic from "next/dynamic";

const Navbar = dynamic(() => import("@/components/ui/navbar"), { ssr: false });
const Hero = dynamic(() => import("@/components/sections/hero"), {
  ssr: false,
});
const FeaturedCollections = dynamic(
  () => import("@/components/sections/featured-collections"),
  { ssr: false }
);
const InteractiveShowcase = dynamic(
  () => import("@/components/sections/interactive-showcase"),
  { ssr: false }
);
const BrandStory = dynamic(
  () => import("@/components/sections/brand-story"),
  { ssr: false }
);
const LimitedDrop = dynamic(
  () => import("@/components/sections/limited-drop"),
  { ssr: false }
);
const Testimonials = dynamic(
  () => import("@/components/sections/testimonials"),
  { ssr: false }
);
const Faq = dynamic(() => import("@/components/sections/faq"), { ssr: false });
const Footer = dynamic(() => import("@/components/sections/footer"), {
  ssr: false,
});
const CartDrawer = dynamic(
  () => import("@/components/commerce/cart-drawer"),
  { ssr: false }
);
const StickyCart = dynamic(
  () => import("@/components/commerce/sticky-cart"),
  { ssr: false }
);

const ExitIntent = dynamic(
  () => import("@/components/commerce/exit-intent"),
  { ssr: false }
);

export default function HomeClient() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <FeaturedCollections />
        <InteractiveShowcase />
        <BrandStory />
        <LimitedDrop />
        <Testimonials />
        <Faq />
      </main>

      <Footer />

      {/* Commerce overlays */}
      <CartDrawer />
      <StickyCart />
      <ExitIntent />
    </>
  );
}
