const footerGroups = [
  {
    title: "Product",
    links: ["Overview", "Scanner", "Ingredients", "Alternatives"],
  },
  {
    title: "Company",
    links: ["About", "Careers", "Press", "Contact"],
  },
  {
    title: "Resources",
    links: ["Blog", "Help Center", "Community", "Privacy"],
  },
];

const Footer = () => {
  return (
    <footer className="relative mt-8 border-t border-[#d8decb] bg-[#f3f0e6]">
      <div className="absolute inset-x-0 top-0 h-px bg-white/70" />
      <div className="mx-auto w-full max-w-7xl px-5 py-14 sm:px-8 lg:px-10 lg:py-16">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:items-start">
          <div>
            <div className="flex items-center gap-2">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#8d9f3b] text-xl font-black text-[#f8f4da] shadow-[0_10px_30px_rgba(62,79,26,0.18)]">
                o
              </div>
              <span className="text-2xl font-black tracking-tight text-[#8d9f3b]">
                live
              </span>
            </div>

            <p className="mt-4 max-w-xl text-sm leading-7 text-[#66705d] sm:text-base">
              Olive helps families make better grocery decisions with clear
              scoring, ingredient context, and fast product comparisons.
            </p>

            <div className="mt-6 flex flex-wrap gap-3 text-sm font-medium text-[#445037]">
              <span className="rounded-full bg-white/70 px-4 py-2 shadow-sm">
                support@olive.app
              </span>
              <span className="rounded-full bg-white/70 px-4 py-2 shadow-sm">
                @oliveapp
              </span>
              <span className="rounded-full bg-white/70 px-4 py-2 shadow-sm">
                New York, US
              </span>
            </div>
          </div>

          <div className="grid gap-8 sm:grid-cols-3">
            {footerGroups.map((group) => (
              <div key={group.title}>
                <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-[#445037]">
                  {group.title}
                </h2>
                <ul className="mt-4 space-y-3 text-sm text-[#66705d]">
                  {group.links.map((link) => (
                    <li key={link}>
                      <a href="#" className="transition hover:text-[#243017]">
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-[#d8decb] pt-6 text-sm text-[#728062] sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Olive. All rights reserved.</p>
          <div className="flex flex-wrap gap-4">
            <a href="#" className="transition hover:text-[#243017]">
              Terms
            </a>
            <a href="#" className="transition hover:text-[#243017]">
              Privacy
            </a>
            <a href="#" className="transition hover:text-[#243017]">
              Cookies
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
