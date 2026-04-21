import BrandMark from "./BrandMark";

const Header = ({ navItems }) => {
  return (
    <header className="mx-auto flex w-full max-w-7xl items-center justify-between px-5 py-6 sm:px-8 lg:px-10">
      <BrandMark />

      <nav className="hidden items-center gap-8 text-sm font-medium text-[#4f5b40] lg:flex">
        {navItems.map((item) => (
          <a key={item} href="#" className="transition hover:text-[#243017]">
            {item}
            {item === "Solutions" || item === "Blog" || item === "Food" ? (
              <span className="ml-1 align-middle text-[10px]">v</span>
            ) : null}
          </a>
        ))}
      </nav>

      <div className="flex items-center gap-3">
        <a
          href="#"
          className="text-sm font-medium text-[#4f5b40] transition hover:text-[#243017]"
        >
          Sign in
        </a>
        <a
          href="#"
          className="inline-flex items-center gap-2 rounded-full bg-[#34431d] px-5 py-3 text-sm font-semibold text-white shadow-[0_16px_30px_rgba(52,67,29,0.25)] transition hover:-translate-y-0.5 hover:bg-[#2a3617]"
        >
          Get Olive
          <span aria-hidden="true">-&gt;</span>
        </a>
      </div>
    </header>
  );
};

export default Header;
