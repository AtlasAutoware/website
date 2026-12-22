import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { SponsorWall } from "@/components/SponsorWall";
import { Assembly } from "@/components/home/Assembly";
import { Hero } from "@/components/home/Hero";
import { Join } from "@/components/home/Join";
import { NotIncluded } from "@/components/home/NotIncluded";
import { RealOne } from "@/components/home/RealOne";
import { StudentDriver } from "@/components/home/StudentDriver";
import { pageHead } from "@/lib/meta";

export const Route = createFileRoute("/")({
  head: () =>
    pageHead({
      path: "/",
      title: "Atlas Autoware: student-built self-driving race cars",
      description:
        "A student-run 501(c)(3) in Fairfax, Virginia, building a self-driving race car one tenth the size of a real one.",
    }),
  component: HomePage,
});

/** The headlines, read alone, tell the story. Keep it that way when you change one. */
function HomePage() {
  return (
    <>
      <Nav />
      <main id="main">
        <Hero />
        <Assembly />
        <RealOne />
        <StudentDriver />
        <NotIncluded />
        <Join />
        <SponsorWall />
      </main>
      <Footer />
    </>
  );
}
