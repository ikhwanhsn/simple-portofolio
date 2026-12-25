import type { Metadata } from "next";
import Companies from "@/components/home/Companies";
import Hero from "@/components/home/Hero";
import SelectedWork from "@/components/home/SelectedWork";
import Thesis from "@/components/home/Thesis";
import TrackRecord from "@/components/home/TrackRecord";
import { SITE_URL, profile } from "@/data/profile";

export const metadata: Metadata = {
  alternates: { canonical: SITE_URL },
  openGraph: {
    url: SITE_URL,
    title: `${profile.name} | Founder of Syra AI · Agentrail · CTO of S3Labs`,
    description: `${profile.tagline}. Founder of Syra AI and Agentrail. CTO of S3Labs. ${profile.thesis}.`,
  },
};

export default function Home() {
  return (
    <main>
      <Hero />
      <Companies />
      <SelectedWork />
      <TrackRecord />
      <Thesis />
    </main>
  );
}
