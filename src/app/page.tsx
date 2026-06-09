import type { Metadata } from "next";
import HomeClient from "@/components/home-client";

export const metadata: Metadata = {
  title: "VELOCITY — Premium Hot Wheels Collectibles & Racing Products",
  description:
    "Discover rare Hot Wheels collectibles, premium racing products, and limited edition die-cast cars. Experience the thrill of collecting at its finest.",
};

export default function HomePage() {
  return <HomeClient />;
}
