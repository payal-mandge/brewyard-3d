"use client";

import { useMemo, useState } from "react";
import BrewyardScene from "../components/canvas/BrewyardScene";

interface MenuItem {
  name: string;
  tag?: string;
  image?: string;
}

interface MenuCategory {
  title: string;
  subtitle?: string;
  items: MenuItem[];
}

const DRINK_CATEGORIES: MenuCategory[] = [
  {
    title: "Manual Brews",
    subtitle: "Hand-brewed to order. Ask your barista for today's beans.",
    items: [
      { name: "Harley Estate", tag: "Indian Single Origin" },
      { name: "Weaver", tag: "International Lots · Limited" },
      { name: "Colombian Watermelon", tag: "International Lots · Limited" },
      { name: "Red Fruit", tag: "International Lots · Limited" },
      { name: "White Honey", tag: "International Lots · Limited" },
    ],
  },
  {
    title: "Brewyard Signatures",
    items: [
      { name: "Jaggery Oat Latte", tag: "hot · iced" },
      { name: "Golden Dune Latte" },
      { name: "Desert Ember Mocha" },
      { name: "Kaapi Cloud" },
      { name: "Cranberry Cloud" },
      { name: "Mont Blanc" },
    ],
  },
  {
    title: "Frappés",
    items: [
      { name: "Classic Frappé" },
      { name: "Hazelnut Frappé" },
      { name: "Tiramisu Frappé" },
      { name: "Nutella Frappé" },
      { name: "Biscoff Frappé" },
    ],
  },
  {
    title: "Classics",
    items: [
      { name: "Espresso", tag: "hot · iced" },
      { name: "Americano", tag: "hot · iced" },
      { name: "Latte", tag: "hot · iced" },
      { name: "Cappuccino" },
      { name: "Flat White" },
      { name: "Cortado" },
      { name: "Macchiato" },
      { name: "Spanish Bombón" },
      { name: "Affogato" },
      { name: "Callebaut Mocha", tag: "hot · iced" },
      { name: "Vietnamese Iced Coffee" },
      { name: "Filter Coffee", tag: "hot · iced" },
      { name: "Hot Chocolate" },
      { name: "Cold Chocolate" },
    ],
  },
  {
    title: "Cold Brews",
    items: [
      { name: "Classic Cold Brew" },
      { name: "Sunset Cold Brew" },
      { name: "Date Cold Brew" },
      { name: "Cocoa Cold Brew" },
      { name: "Yuzu Cold Brew" },
      { name: "Nitro Cold Brew" },
      { name: "Cold Brew Bottle" },
    ],
  },
  {
    title: "Refreshers",
    items: [
      { name: "Mint Mojito" },
      { name: "Yuzu Iced Tea" },
      { name: "Red Bloom" },
      { name: "Strawberry Lime" },
      { name: "Spice Island" },
    ],
  },
  {
    title: "Matcha",
    items: [
      { name: "Matcha Latte" },
      { name: "Iced Matcha Latte" },
      { name: "Coconut Matcha Cloud" },
      { name: "Berry Matcha" },
      { name: "Matchagato" },
    ],
  },
  {
    title: "Speciality Tea",
    items: [
      { name: "Chamomile Tea" },
      { name: "Hibiscus Tea" },
      { name: "Cascara" },
    ],
  },
];

const KITCHEN_CATEGORIES: MenuCategory[] = [
  {
    title: "Bakery",
    items: [
      {
        name: "Butter Croissant",
        image: "/images/menu/crossaint.png",
      },
      { name: "Chocolate Croissant",
        image: "/images/menu/Chocolate-Croissant.png",
       },
      { name: "Almond Croissant",
        image: "/images/menu/Almond-Croissant.png",
       },
      { name: "Cinnamon Roll",
         image: "/images/menu/Cinnamon-Roll.png",
       },
      { name: "Raspberry & White Chocolate Cookie",
         image: "/images/menu/Raspberry-cookie.png",
       },
    ],
  },
  {
    title: "Breakfast All Day",
    subtitle: "Pancakes, French Toast, Freshery & Savoury",
    items: [
      {
        name: "Nutella Banana Bliss Pancakes",
        tag: "Pancakes & French Toast",
        image: "/images/menu/breakfast/nutella-pancakes.png",
      },
      { name: "Double Choco Chip Pancakes", 
        tag: "Pancakes & French Toast",
        image: "/images/menu/breakfast/double-choco-chip-pancake.png",
      },
      {
        name: "Classic Cinnamon Sugar French Toast",
        tag: "Pancakes & French Toast",
        image: "/images/menu/breakfast/Classic-Cinnamon-Sugar-French-Toast.png",
      },
      {
        name: "Orange Mascarpone Cream French Toast",
        tag: "Pancakes & French Toast",
        image: "/images/menu/breakfast/Orange-Mascarpone-Cream-French-Toast.png",
      },
      { name: "Fresh Cut Fruit Platter", 
        tag: "Freshery",
        image: "/images/menu/breakfast/Fresh-Cut-Fruit-Platter.png",
      },
      { name: "Yoghurt Berry Parfait", 
        tag: "Freshery",
        image: "/images/menu/breakfast/Yoghurt-Berry-Parfait.png",
      },
      { name: "RAW Orange Juice", 
        tag: "Freshery",
        image: "/images/menu/breakfast/RAW-Orange-Juice.png",
      },
      { name: "RAW Tender Coconut", 
        tag: "Freshery",
        image: "/images/menu/breakfast/RAW-Tender-Coconut.png",
      },
      {
        name: "Classic Avocado on Sourdough",
        tag: "Savoury",
        image: "/images/menu/breakfast/avo_toast.png",
      },
      { name: "Baked Beans on Toast", 
        tag: "Savoury",
        image: "/images/menu/breakfast/Baked-Beans-on-Toast.png",
      },
    ],
  },
  {
    title: "Salads",
    items: [
      { name: "Caesar Salad" },
      { name: "Rucola, Burrata & Grilled Peach Salad" },
      { name: "The Brewyard Salad" },
    ],
  },
  {
    title: "Small Bites",
    items: [
      { name: "Fries", tag: "salted · piri piri" },
      { name: "Loaded Nachos" },
      { name: "Garlic Bread / Cheesy Garlic Bread" },
      { name: "Tomato & Olive Bruschetta" },
      { name: "Korean Bun" },
      { name: "Bairuti Hummus, Olive & Feta" },
      { name: "Cajun Dusted Polenta Fingers" },
      { name: "Mushroom & Cheddar Croquettes" },
    ],
  },
  {
    title: "Toasties & Melts",
    subtitle: "Served with a side salad",
    items: [
      { name: "Peri Peri Paneer Fire Toast" },
      { name: "Fiery Grilled Cheese Toast" },
      { name: "Creamy Amaranth & Corn Toast" },
      { name: "Smoky BBQ Paneer Panini Melt" },
      { name: "Harissa Mushroom Panini Melt" },
      { name: "3 Cheese & Spring Onion Panini Melt" },
    ],
  },
  {
    title: "Croissawich & Burgers",
    items: [
      { name: "Cajun Paneer Croissant" },
      { name: "Pesto Veggies & Burrata Croissant" },
      { name: "Teriyaki Mushroom & Asian Slaw Croissant" },
      { name: "Pesto Bomb Pull Apart" },
      { name: "Crispy Veggie Cheese Burger" },
      { name: "Hot Habanero Grilled Paneer Burger" },
    ],
  },
  {
    title: "Pasta",
    subtitle: "Spaghetti, penne or whole wheat",
    items: [
      { name: "Aglio Olio" },
      { name: "Fiery Arrabbiata" },
      { name: "Cheesy Alfredo" },
      { name: "Creamy Pesto" },
      { name: "Pink Sauce" },
      { name: "Truffled Mac n Cheese" },
    ],
  },
  {
    title: "Large Bowls",
    items: [
      { name: "Lasagna al Forno" },
      { name: "OG Baked Veg" },
      { name: "Hungarian Mushroom Goulash" },
      { name: "Tex Mex Bowl" },
      { name: "The Brewyard Bowl" },
    ],
  },
  {
    title: "Desserts",
    items: [
      { name: "Lotus Biscoff" },
      {
        name: "Tiramisu",
        image: "/images/menu/tiramisu.png",
      },
      { name: "Gooey Chocolate Brownie with Vanilla Ice Cream" },
      { name: "Chocolate Hazelnut Crunch" },
      { name: "Coffee Tres Leches" },
      { name: "Seasonal Cheesecake" },
      { name: "The Brewyard Insomnia Cookie" },
    ],
  },
];

const BRANCHES = [
  {
    name: "Law College Road",
    vibe: "Garden bungalow with glass conservatory & courtyard",
    address:
      "Gadgil Bungalow, 129 B, Law College Rd, opp. Nirmitee the Gallery, Murlidhar Smruti Society, Apex Colony, Erandwane, Pune, Maharashtra 411038",
    hours: "Open daily · 11:00 AM – 11:00 PM",
    image: "/images/branches/law-college-road.jpg",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Gadgil+Bungalow%2C+129+B%2C+Law+College+Rd%2C+Erandwane%2C+Pune+411038",
  },
  {
    name: "Bibvewadi",
    vibe: "Boutique café corner with cosy seating & board games",
    address:
      "Soba, Savera Complex, near Chintamani Hospital, Parshwanath Nagar, Padmavati Nagar, Bibvewadi, Pune, Maharashtra 411037",
    hours: "Open daily · 8:30 AM – 11:00 PM",
    image: "/images/branches/bibvewadi.jpg",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Soba%2C+Savera+Complex%2C+near+Chintamani+Hospital%2C+Bibvewadi%2C+Pune+411037",
  },
];

export default function HomePage() {
  const [activeMenuTab, setActiveMenuTab] = useState<"drinks" | "kitchen">(
    "drinks"
  );

  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const visibleCategories =
    activeMenuTab === "drinks" ? DRINK_CATEGORIES : KITCHEN_CATEGORIES;

  const { foodRowLeft, foodRowRight } = useMemo(() => {
    const allFood = KITCHEN_CATEGORIES.flatMap((cat) =>
      cat.items.map((item) => ({
        name: item.name,
        category: cat.title,
        image: item.image,
      }))
    );
    const mid = Math.ceil(allFood.length / 2);
    const firstHalf = allFood.slice(0, mid);
    const secondHalf = allFood.slice(mid);

    return {
      foodRowLeft: [...firstHalf, ...firstHalf],
      foodRowRight: [...secondHalf, ...secondHalf],
    };
  }, []);

  return (
   <main className="relative min-h-screen w-full overflow-x-clip bg-[#c0f2ac] text-[#F5EFE4] selection:bg-[#6E8B5E] selection:text-[#0C0A09]">
      {/* Fixed 3D Layer */}
      <BrewyardScene />

      {/* Minimal Top Navigation (10% Black + Deep Coffee/Pista + 10% Ivory) */}
   <header className="fixed top-0 left-0 right-0 z-30 flex h-16 md:h-20 items-center justify-between gap-2 px-4 sm:px-6 md:px-10 lg:px-14 backdrop-blur-md bg-[#0C0A09]/85 border-b border-[#6E8B5E]/25">
  <a
    href="#"
    aria-label="The Brewyard Home"
    className="inline-flex min-w-0 shrink items-center"
  >
    <img
      src="/images/logo/logo.png"
      alt="The Brewyard"
      className="h-10 w-auto max-w-[125px] object-contain origin-left scale-[1.15] sm:h-12 sm:max-w-[190px] sm:scale-[1.5] md:h-14 md:max-w-[240px] md:scale-[2.2] lg:h-16 lg:max-w-[320px] lg:scale-[4]"
    />
  </a>

  <nav className="hidden md:flex items-center gap-6 lg:gap-8 text-[12px] lg:text-[13px] tracking-[0.16em] uppercase text-[#B5C9A8]">
    <a href="#about" className="hover:text-[#F5EFE4] transition-colors">About</a>
    <a href="#menu" className="hover:text-[#F5EFE4] transition-colors">Menu</a>
    <a href="#events" className="hover:text-[#F5EFE4] transition-colors">Events</a>
    <a href="#visit" className="hover:text-[#F5EFE4] transition-colors">Visit</a>
  </nav>

  <div className="relative z-20 flex shrink-0 items-center gap-2">
    <a
      href="#visit"
      className="shrink-0 rounded-full border border-[#8BA87A]/45 bg-[#3F5237] px-3 py-1.5 text-[11px] font-medium tracking-[0.14em] uppercase text-[#F5EFE4]"
    >
      Reserve
    </a>

    <button
      type="button"
      onClick={() => setIsSidebarOpen(true)}
      aria-label="Open menu"
      className="flex md:hidden h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#8BA87A] bg-[#1A1614] text-[#F5EFE4]"
    >
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
        <line x1="3" y1="6" x2="21" y2="6" />
        <line x1="3" y1="12" x2="21" y2="12" />
        <line x1="3" y1="18" x2="21" y2="18" />
      </svg>
    </button>
  </div>
</header>

      {/* Mobile Sidebar Drawer */}
      {isSidebarOpen && (
        <div className="fixed inset-0 z-40 md:hidden">
          {/* Dark Backdrop */}
          <div
            onClick={() => setIsSidebarOpen(false)}
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
          />

          {/* Slide-in Panel */}
          <aside className="relative ml-auto flex h-full w-64 max-w-[80vw] flex-col justify-between border-l border-[#6E8B5E]/30 bg-[#0C0A09] p-6 shadow-2xl">
            <div>
              <div className="flex items-center justify-between border-b border-[#6E8B5E]/25 pb-4">
                <span className="text-xs font-medium tracking-[0.2em] uppercase text-[#B5C9A8]">
                  Menu
                </span>
                <button
                  type="button"
                  onClick={() => setIsSidebarOpen(false)}
                  aria-label="Close menu"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-[#6E8B5E]/35 text-lg leading-none text-[#F5EFE4] hover:bg-[#3F5237] transition-colors"
                >
                  ×
                </button>
              </div>

              <nav className="mt-6 flex flex-col gap-5 text-sm tracking-[0.18em] uppercase text-[#F5EFE4]">
                <a
                  href="#about"
                  onClick={() => setIsSidebarOpen(false)}
                  className="hover:text-[#B5C9A8] transition-colors"
                >
                  About
                </a>
                <a
                  href="#menu"
                  onClick={() => setIsSidebarOpen(false)}
                  className="hover:text-[#B5C9A8] transition-colors"
                >
                  Menu
                </a>
                <a
                  href="#events"
                  onClick={() => setIsSidebarOpen(false)}
                  className="hover:text-[#B5C9A8] transition-colors"
                >
                  Events
                </a>
                <a
                  href="#visit"
                  onClick={() => setIsSidebarOpen(false)}
                  className="hover:text-[#B5C9A8] transition-colors"
                >
                  Visit
                </a>
              </nav>
            </div>

            <a
              href="#visit"
              onClick={() => setIsSidebarOpen(false)}
              className="w-full rounded-full border border-[#8BA87A]/45 bg-[#3F5237] py-2.5 text-center text-xs font-medium tracking-[0.16em] uppercase text-[#F5EFE4] hover:bg-[#F5EFE4] hover:text-[#0C0A09] transition-colors"
            >
              Reserve a Table
            </a>
          </aside>
        </div>
      )}
      {/* SECTION 1: HERO (Deep Pista + Dark Roast Coffee + Ivory + Black) */}
      <section className="relative z-10 mx-auto flex min-h-screen max-w-6xl items-center px-6 pt-20 md:px-14">
        <div className="max-w-lg rounded-3xl bg-[#466b37]/90 p-6 backdrop-blur-md border border-[#8BA87A]/25 md:p-8 shadow-2xl transition-all duration-700">
          <p className="mb-4 inline-flex items-center gap-2 rounded-full bg-[#663516] px-3.5 py-1 text-xs font-semibold tracking-[0.2em] uppercase text-[#E3D5C3] border border-[#8BA87A]/30">
            <span className="h-1.5 w-1.5 rounded-full bg-[#8BA87A]" />
            Speciality Coffee · Pune
          </p>
          <h1 className="font-serif text-6xl leading-[1.06] tracking-tight text-[#F5EFE4] md:text-4xl">
            Come for the coffee.

            <br />
            <span className="text-[#A8C496]">Stay for the experience.</span>
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-[#DFD3C3] md:text-xl">
            The Brewyard is a speciality coffee house serving SCA 84+ beans from India's most celebrated estates, with an all-day kitchen. You'll find us on Law College Road and in Bibvewadi.
            
          </p>
          <div className="mt-8 flex items-center gap-4">
            <a
              href="#menu"
              className="rounded-full bg-[#0C0A09] px-7 py-3.5 text-[13px] font-medium tracking-[0.18em] uppercase text-[#F5EFE4] border border-[#8BA87A]/30 hover:bg-[#4E2F1B] transition-colors"
            >
              Explore Menu
            </a>
            
            <a
              href="#about"
              className="rounded-full border border-[#8BA87A]/40 bg-[#3B2314]/90 px-5 py-3 text-[13px] font-medium tracking-[0.18em] uppercase text-[#F5EFE4] hover:bg-[#586F4D] transition-colors"
            >
              About Us ↓
            </a>
          </div>
        </div>
      </section>

      {/* SECTION 2: ABOUT (Dark Roast Coffee Surface + Deep Pista Accents) */}
      <section
        id="about"
        className="relative z-10 mx-auto flex min-h-screen max-w-6xl items-center justify-end px-6 py-24 md:px-14"
      >
        <div className="max-w-lg rounded-3xl bg-[#3B2314]/75 transparent p-8 backdrop-blur-md border border-[#8BA87A]/25 shadow-2xl">
          <p className="mb-3 inline-block rounded-full bg-[#3F5237] px-3.5 py-1 text-[13px] font-semibold tracking-[0.22em] uppercase text-[#F5EFE4] border border-[#8BA87A]/30 ">
            01 · About The Brewyard
          </p>
          <h2 className="font-serif text-4xl leading-tight text-[#F5EFE4] md:text-6xl">
            Great coffee, crafted into moments.
          </h2>
          <p className="mt-5 text-base leading-relaxed text-[#E3D5C3] md:text-lg">
            The Brewyard began as a passion for great coffee and grew into a mission to create an experience for everyone. We believe in more than serving an authentic cup. We believe in crafting moments. Every brew blends tradition, warmth and a love for quality.

            Whether you're in for a quick caffeine fix or a long conversation, you're always welcome.
          </p>
          <div className="mt-8 grid grid-cols-3 gap-4 border-t border-[#8BA87A]/20 pt-6">
            <div className="rounded-2xl bg-[#2E3D28] p-3 border border-[#8BA87A]/20">
              <p className="font-serif text-3xl text-[#A8C496]">★ 4.7
              </p>
              <p className="mt-1 text-[11px] font-semibold uppercase tracking-wider text-[#F5EFE4]">
                Bibvewadi on Google
              </p>
            </div>
            <div className="rounded-2xl bg-[#2E3D28] p-3 border border-[#8BA87A]/20">
              <p className="font-serif text-3xl text-[#A8C496]">★ 4.4 </p>
              <p className="mt-1 text-[11px] font-semibold uppercase tracking-wider text-[#F5EFE4]">
                Law College Road on Google
              </p>
            </div>
            <div className="rounded-2xl bg-[#2E3D28] p-3 border border-[#8BA87A]/20">
              <p className="font-serif text-3xl text-[#A8C496]">84+</p>
              <p className="mt-1 text-[11px] font-semibold uppercase tracking-wider text-[#F5EFE4]">
                SCA Score
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: FULL BAR & KITCHEN MENU */}
      <section
        id="menu"
        className="relative z-10 mx-auto max-w-6xl px-6 py-24 md:px-14"
      >
       <div className="text-center">
          <p className="inline-block rounded-full bg-[#466b37] px-3.5 py-1 text-[13px] font-semibold tracking-[0.22em] uppercase text-[#A8C496] border border-[#8BA87A]/25">
            02 · Barista & Kitchen Selection
          </p>
          <h2 className="mt-3 font-serif text-5xl text-[#F5EFE4] md:text-6xl">
            The Menu
          </h2>
        </div>

        {/* Dual-Row Kinetic Menu Animation (Deep Pista & Dark Roast Coffee) */}
        <div
          className="marquee-wrapper relative mt-10 overflow-hidden rounded-3xl border border-[#8BA87A]/25 bg-[#466b37]/90 py-6 px-2 backdrop-blur-md shadow-xl"
          style={{
            maskImage:
              "linear-gradient(to right, transparent, black 6%, black 95%, transparent)",
            WebkitMaskImage:
              "linear-gradient(to right, transparent, black 6%, black 95%, transparent)",
          }}
        >
          {/* Row 1: Food Only (Right -> Left) */}
          <div className="animate-marquee-left group/row items-center">
            {foodRowLeft.map((entry, idx) => (
              <span
                key={`food-left-${entry.name}-${idx}`}
                className="mx-5 inline-flex items-center gap-3.5 whitespace-nowrap rounded-2xl bg-[#3B2314] p-2 pr-3.5 border border-[#8BA87A]/25 transition-opacity duration-300 group-hover/row:opacity-45 hover:!opacity-100"
              >
                {entry.image && (
                  <img
                    src={entry.image}
                    alt={entry.name}
                    className="h-28 w-28 md:h-32 md:w-32 shrink-0 rounded-xl object-cover shadow-md border border-[#8BA87A]/25"
                  />
                )}
                <span className="flex flex-col">
                  <span className="font-serif text-sm tracking-tight text-[#F5EFE4] md:text-base">
                    {entry.name}
                  </span>
                  <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#A8C496]">
                    {entry.category}
                  </span>
                </span>
                <span className="ml-1 text-[10px] text-[#A8C496]/70">✦</span>
              </span>
            ))}
          </div>

          {/* Row 2: Food Only (Left -> Right) */}
          <div className="animate-marquee-right group/row mt-6 items-center">
            {foodRowRight.map((entry, idx) => (
              <span
                key={`food-right-${entry.name}-${idx}`}
                className="mx-4 inline-flex items-center gap-3.5 whitespace-nowrap rounded-2xl border border-[#8BA87A]/30 bg-[#0C0A09]/85 p-2.5 pr-4 backdrop-blur-sm transition-all duration-300 group-hover/row:opacity-45 hover:!opacity-100 hover:border-[#F5EFE4]/50 hover:-translate-y-0.5"
              >
                {entry.image && (
                  <img
                    src={entry.image}
                    alt={entry.name}
                    className="h-28 w-28 md:h-32 md:w-32 shrink-0 rounded-xl object-cover shadow-md border border-[#8BA87A]/25"
                  />
                )}
                <span className="flex flex-col">
                  <span className="text-xs font-medium tracking-wide text-[#F5EFE4] md:text-sm">
                    {entry.name}
                  </span>
                  <span className="mt-0.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#C9A882]">
                    {entry.category}
                  </span>
                </span>
              </span>
            ))}
          </div>
        </div>

        {/* Drinks / Kitchen Toggle */}
        <div className="mt-5 mb-5 text-center">
          <div className="inline-flex rounded-full border border-[#8BA87A]/30 bg-[#2E3D28] p-1 backdrop-blur-md">
            <button
              type="button"
              onClick={() => setActiveMenuTab("drinks")}
              className={`rounded-full px-5 py-2 text-[13px] font-medium tracking-[0.16em] uppercase transition-colors ${
                activeMenuTab === "drinks"
                  ? "bg-[#0C0A09] text-[#F5EFE4]"
                  : "text-[#DFD3C3] hover:bg-[#3B2314] hover:text-[#F5EFE4]"
              }`}
            >
              Coffee & Bar ({DRINK_CATEGORIES.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveMenuTab("kitchen")}
              className={`rounded-full px-5 py-2 text-[13px] font-medium tracking-[0.16em] uppercase transition-colors ${
                activeMenuTab === "kitchen"
                  ? "bg-[#0C0A09] text-[#F5EFE4]"
                  : "text-[#DFD3C3] hover:bg-[#3B2314] hover:text-[#F5EFE4]"
              }`}
            >
              Kitchen & Bakery ({KITCHEN_CATEGORIES.length})
            </button>
          </div>
        </div>

        {/* Menu Categories Grid */}
        <div className="grid gap-5 md:grid-cols-2">
          {visibleCategories.map((category) => (
            <div
              key={category.title}
              className="rounded-3xl border border-[#8BA87A]/25 bg-[#3B2314]/75 transparent p-5 backdrop-blur-md md:p-6 shadow-xl"
            >
              <div className="border-b border-[#8BA87A]/20 pb-2.5">
                <h3 className="font-serif text-2xl text-[#F5EFE4]">
                  {category.title}
                </h3>
                {category.subtitle && (
                  <p className="mt-0.5 text-sm leading-snug text-[#C9A882]">
                    {category.subtitle}
                  </p>
                )}
              </div>

              <ul className="mt-3 divide-y divide-[#8BA87A]/15">
                {category.items.map((item) => (
                  <li
                    key={`${category.title}-${item.name}-${item.tag ?? ""}`}
                    className="flex items-center justify-between gap-3 py-2"
                  >
                    <div className="flex items-center gap-3">
                      {item.image && (
                        <img
                          src={item.image}
                          alt={item.name}
                          className="h-14 w-14 shrink-0 rounded-xl object-cover shadow-md border border-[#8BA87A]/25"
                        />
                      )}
                      <span className="text-sm font-medium text-[#F5EFE4] md:text-base">
                        {item.name}
                      </span>
                    </div>
                    {item.tag && (
                      <span className="shrink-0 rounded-full bg-[#2E3D28] px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-[#B5C9A8] border border-[#8BA87A]/25">
                        {item.tag}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

       
      </section>

      {/* SECTION 4: EVENTS */}
      <section
        id="events"
        className="relative z-10 mx-auto flex min-h-screen max-w-6xl flex-col justify-center px-6 py-24 md:px-14"
      >
        <div className="max-w-3xl rounded-3xl border border-[#8BA87A]/25 bg-[#466b37]/75 transparent p-8 backdrop-blur-md md:p-10 shadow-2xl">
          <p className="mb-2 inline-block rounded-full bg-[#3B2314] px-3.5 py-1 text-xs font-semibold tracking-[0.22em] uppercase text-[#A8C496] border border-[#8BA87A]/25">
            03 · Gatherings & Tastings
          </p>
          <h2 className="mt-2 font-serif text-3xl leading-tight text-[#F5EFE4] md:text-5xl">
            Events at The Brewyard
          </h2>

          <div className="mt-8 rounded-2xl border border-dashed border-[#8BA87A]/35 bg-[#0C0A09]/70 p-8 text-center">
            <p className="font-serif text-xl text-[#F5EFE4]">
              No upcoming events scheduled right now.
            </p>
            <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[#DFD3C3]">
              Check back soon for future cuppings, workshops, and community
              gatherings across our Law College Road and Bibvewadi spaces.
            </p>
          </div>

          <div className="mt-8 rounded-2xl border border-[#8BA87A]/25 bg-[#3B2314] p-6 md:p-7">
            <p className="text-[11px] font-semibold tracking-[0.22em] uppercase text-[#A8C496]">
              Contact us
            </p>
            <h3 className="mt-1 font-serif text-2xl text-[#F5EFE4]">
              Say hello
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#E3D5C3]">
              Table bookings, large groups, private events or bulk cold brew
              orders: reach the outlet directly or write to us.
            </p>

            <div className="mt-5 border-t border-[#8BA87A]/20 pt-4">
              <p className="text-xs leading-relaxed text-[#C9A882]">
                Collaborations, events and feedback:
              </p>
              <div className="mt-2 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-semibold text-[#F5EFE4]">
                <a
                  href="mailto:admin@thebrewyard.in"
                  className="underline decoration-[#8BA87A]/50 underline-offset-4 hover:text-[#A8C496] transition-colors"
                >
                  admin@thebrewyard.in
                </a>
                <a
                  href="tel:+917820893140"
                  className="underline decoration-[#8BA87A]/50 underline-offset-4 hover:text-[#A8C496] transition-colors"
                >
                  Phone 078208 93140
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: VISIT & BOTH BRANCH LOCATIONS */}
      <section
        id="visit"
        className="relative z-10 mx-auto flex min-h-screen max-w-6xl items-center px-6 py-24 md:px-14"
      >
        <div className="max-w-2xl rounded-3xl border border-[#8BA87A]/25 bg-[#466b37]/90 transparent p-8 backdrop-blur-md md:p-10 shadow-2xl">
          <p className="mb-2 inline-block rounded-full bg-[#3B2314] px-3.5 py-1 text-xs font-semibold tracking-[0.22em] uppercase text-[#A8C496] border border-[#8BA87A]/25">
            04 · Visit Us
          </p>
          <h2 className="mt-2 font-serif text-3xl leading-tight text-[#F5EFE4] md:text-5xl">
            Two yards, one obsession.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#DFD3C3] md:text-base">
            Drop by for a morning pour-over, an afternoon brunch, or an evening
            cold brew at either of our Pune branches.
          </p>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {BRANCHES.map((branch) => (
              <div
                key={branch.name}
                className="flex flex-col justify-between overflow-hidden rounded-2xl border border-[#8BA87A]/25 bg-[#3B2314]"
              >
                <div>
                  <div className="h-44 w-full overflow-hidden border-b border-[#8BA87A]/20">
                    <img
                      src={branch.image}
                      alt={branch.name}
                      className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                    />
                  </div>
                  <div className="p-5 pb-0">
                    <h3 className="font-serif text-xl text-[#F5EFE4]">
                      {branch.name}
                    </h3>
                    <p className="mt-1 text-xs font-semibold text-[#A8C496]">
                      {branch.vibe}
                    </p>
                    <p className="mt-3 text-xs leading-relaxed text-[#E3D5C3]">
                      {branch.address}
                    </p>
                  </div>
                </div>

                <div className="mx-5 mb-5 mt-4 flex items-center justify-between gap-3 border-t border-[#8BA87A]/20 pt-3">
                  <p className="text-xs font-semibold text-[#C9A882]">
                    {branch.hours}
                  </p>
                  <a
                    href={branch.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="shrink-0 rounded-full bg-[#0C0A09] px-3.5 py-1.5 text-[10px] font-medium tracking-[0.14em] uppercase text-[#F5EFE4] border border-[#8BA87A]/30 hover:bg-[#586F4D] transition-colors"
                  >
                    Get Direction ↗
                  </a>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 rounded-2xl border border-[#8BA87A]/25 bg-[#0C0A09]/75 p-5">
            <p className="font-serif text-lg text-[#F5EFE4]">Write to us</p>
            <p className="mt-1 text-xs leading-relaxed text-[#DFD3C3]">
              Collaborations, events and feedback:
            </p>
            <a
              href="mailto:admin@thebrewyard.in"
              className="mt-2 inline-block text-sm font-semibold text-[#A8C496] underline decoration-[#8BA87A]/50 underline-offset-4 hover:text-[#F5EFE4] transition-colors"
            >
              admin@thebrewyard.in
            </a>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              className="rounded-full bg-[#0C0A09] px-7 py-3.5 text-xs font-medium tracking-[0.18em] uppercase text-[#F5EFE4] border border-[#8BA87A]/35 hover:bg-[#4E2F1B] transition-colors"
            >
              Book a Table
            </button>
            <span className="rounded-full bg-[#3B2314] px-3.5 py-1 text-xs font-semibold text-[#B5C9A8] border border-[#8BA87A]/25">
              Law College Rd · Bibvewadi, Pune
            </span>
          </div>
        </div>
      </section>
    </main>
  );
}