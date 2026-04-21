import FeatureCards from "../components/FeatureCards";
import Footer from "../components/Footer";
import Header from "../components/Header";
import PhoneMockup from "../components/PhoneMockup";
import TrustBadge from "../components/TrustBadge";

const navItems = [
  "Solutions",
  "Features",
  "Pricing",
  "Blog",
  "Restaurants",
  "Food",
];

const avatars = [
  { initials: "A", tint: "from-[#36461f] to-[#839447]" },
  { initials: "M", tint: "from-[#7a8d3a] to-[#c0cf86]" },
  { initials: "J", tint: "from-[#4c5d28] to-[#97a45a]" },
  { initials: "S", tint: "from-[#93a356] to-[#d8e2ad]" },
];

const features = [
  { value: "12k+", label: "Families trust Olive for guided grocery decisions" },
  {
    value: "1.2M",
    label: "Products scanned and scored with clear ingredient insights",
  },
  { value: "98%", label: "Users say it makes grocery shopping feel simpler" },
];

const galleryCards = [
  {
    title: "Citrus Oat Cookies",
    rating: "92/100",
    label: "Great choice",
    tone: "from-[#f3f4ef] to-[#dfe6cd]",
  },
  {
    title: "Herb Crunch Granola",
    rating: "88/100",
    label: "Smart pick",
    tone: "from-[#f4efe7] to-[#e2d4b8]",
  },
  {
    title: "Fig & Olive Crackers",
    rating: "46/100",
    label: "Avoid",
    tone: "from-[#f0ebe6] to-[#dbc9b3]",
  },
  {
    title: "Garden Seed Bars",
    rating: "81/100",
    label: "Good fit",
    tone: "from-[#e8efe7] to-[#c8d8c8]",
  },
];

const HomePage = () => {
  return (
    <main className="min-h-screen overflow-hidden bg-[#f7f5ef] text-[#223018]">
      <div className="relative isolate min-h-screen">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,rgba(156,185,72,0.18),transparent_32%),radial-gradient(circle_at_80%_15%,rgba(98,123,54,0.14),transparent_24%),linear-gradient(180deg,#fbfaf5_0%,#f4f1e9_100%)]" />
        <div className="absolute -left-40 top-24 -z-10 h-80 w-80 rounded-full bg-[#dfe8b7]/60 blur-3xl" />
        <div className="absolute -right-32 top-88 -z-10 h-96 w-96 rounded-full bg-[#b7d08c]/30 blur-3xl" />

        <Header navItems={navItems} />

        <section className="mx-auto flex w-full max-w-6xl flex-col items-center px-5 pb-16 pt-6 text-center sm:px-8 lg:px-10 lg:pb-24 lg:pt-10">
          <div className="flex flex-col items-center gap-4">
            <TrustBadge
              avatars={avatars}
              label="Trusted by thousands of healthy families"
            />

            <h1 className="max-w-4xl text-5xl font-black leading-[0.96] tracking-[-0.06em] text-[#243017] sm:text-6xl lg:text-7xl">
              The Safest Way to
              <span className="block">Shop for Groceries</span>
            </h1>

            <p className="max-w-2xl text-base leading-7 text-[#66705d] sm:text-lg">
              Use the Olive Food Scanner app to instantly eliminate harmful
              ingredients from your family&apos;s diet and get expert-backed
              food insights.
            </p>

            <div className="flex flex-col items-center gap-4 pt-2 sm:flex-row">
              <a
                href="#"
                className="inline-flex items-center gap-3 rounded-full bg-[#39491f] px-6 py-3.5 text-sm font-semibold text-[#f6f2e6] shadow-[0_14px_30px_rgba(57,73,31,0.25)] transition hover:-translate-y-0.5 hover:bg-[#2f3d19]"
              >
                <span className="text-base">iOS</span>
                Download for iOS
              </a>
              <a
                href="#"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#26301d] transition hover:text-[#39491f]"
              >
                Join the Olive Community
                <span aria-hidden="true">-&gt;</span>
              </a>
            </div>
          </div>

          <div className="mt-14 w-full max-w-5xl">
            <FeatureCards features={features} />
            <PhoneMockup galleryCards={galleryCards} />
          </div>
        </section>

        <Footer />
      </div>
    </main>
  );
};

export default HomePage;
