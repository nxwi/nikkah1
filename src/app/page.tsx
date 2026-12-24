import TopAppBar from "@/components/TopAppBar";
import HeroInteractiveStage from "@/components/HeroInteractiveStage";
import StorySection from "@/components/StorySection";
import NikkahSection from "@/components/NikkahSection";
import TimelineSection from "@/components/TimelineSection";
import FamilyBlessingsSection from "@/components/FamilyBlessingsSection";
import GuestBookSection from "@/components/GuestBookSection";
import FooterSection from "@/components/FooterSection";
import BottomNav from "@/components/BottomNav";

export default function Home() {
  return (
    <div className="min-h-screen bg-heritage-ivory text-on-surface antialiased font-[var(--font-sans-body)] selection:bg-sage selection:text-white overflow-x-hidden">
      {/* Top Navigation Bar - Revealed after invitation awakening */}
      <TopAppBar />

      {/* Main Content Sections */}
      <main className="w-full">
        {/* CHAPTER 01: Hero Invitation & Twin Reveal */}
        <HeroInteractiveStage />

        {/* CHAPTER 02: Sacred Verse & Union */}
        <StorySection />

        {/* CHAPTER 03: Sacred Verse Meaning & Nikah Countdown */}
        <NikkahSection />

        {/* CHAPTER 04: Order of Celebration (Nikah & Reception) */}
        <TimelineSection />

        {/* CHAPTER 05: Blessed By Our Families */}
        <FamilyBlessingsSection />

        {/* CHAPTER 06: Blessings & Prayers (Guest Book) */}
        <GuestBookSection />
      </main>

      {/* Shared Component: Footer */}
      <FooterSection />

      {/* Mobile Bottom Navigation Bar */}
      <BottomNav />
    </div>
  );
}
