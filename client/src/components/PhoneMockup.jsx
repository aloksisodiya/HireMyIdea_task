const PhoneMockup = ({ galleryCards }) => {
  return (
    <div className="relative mx-auto mt-12 flex min-h-195 max-w-3xl items-end justify-center overflow-hidden rounded-[3rem] border border-white/50 bg-white/35 px-4 pb-0 pt-12 shadow-[0_24px_80px_rgba(66,79,34,0.12)] backdrop-blur-sm sm:min-h-205">
      <div className="absolute left-1/2 top-12 h-40 w-80 -translate-x-1/2 rounded-full bg-[#d9e4ab]/60 blur-3xl" />

      <div className="absolute left-6 top-36 hidden w-36 -rotate-12 rounded-4xl border border-white/70 bg-white/60 p-3 shadow-[0_18px_50px_rgba(61,72,35,0.1)] lg:block">
        <div className="h-24 rounded-[1.4rem] bg-linear-to-br from-[#eef3dd] to-[#cfd7b1]" />
        <div className="mt-3 space-y-2">
          <div className="h-3 w-20 rounded-full bg-[#dde3cc]" />
          <div className="h-2 w-14 rounded-full bg-[#e8ecdf]" />
        </div>
      </div>

      <div className="absolute right-7 top-40 hidden w-36 rotate-12 rounded-4xl border border-white/70 bg-white/60 p-3 shadow-[0_18px_50px_rgba(61,72,35,0.1)] lg:block">
        <div className="h-24 rounded-[1.4rem] bg-linear-to-br from-[#ecf1e2] to-[#d7e1b7]" />
        <div className="mt-3 space-y-2">
          <div className="h-3 w-24 rounded-full bg-[#dde3cc]" />
          <div className="h-2 w-16 rounded-full bg-[#e8ecdf]" />
        </div>
      </div>

      <div className="relative z-10 mx-auto w-full max-w-90 pb-0">
        <div className="relative mx-auto h-180 w-full rounded-[3rem] border-10 border-[#eef0eb] bg-[#f8f8f5] p-4 shadow-[0_28px_80px_rgba(36,48,23,0.18)]">
          <div className="mx-auto mt-2 h-6 w-24 rounded-full bg-[#0f1210]" />

          <div className="mt-6 overflow-hidden rounded-[2.2rem] bg-white shadow-[0_20px_50px_rgba(47,58,31,0.08)]">
            <div className="relative h-56 bg-[#d9e4c3]">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.6),transparent_45%),linear-gradient(135deg,rgba(48,64,17,0.14),transparent_60%)]" />
              <div className="absolute left-4 top-4 rounded-full bg-white/85 px-3 py-1 text-[11px] font-semibold text-[#3e4c22] shadow-sm">
                Live scan
              </div>
              <div className="absolute bottom-4 left-1/2 h-36 w-[78%] -translate-x-1/2 rounded-[1.8rem] border-4 border-white/80 bg-[linear-gradient(160deg,#fffdf3_0%,#f1ead2_100%)] shadow-[0_18px_40px_rgba(38,45,24,0.14)]">
                <div className="absolute inset-x-4 top-5 flex gap-3">
                  <div className="h-20 flex-1 rounded-2xl bg-[linear-gradient(135deg,#d2c18f,#f3eddf)]" />
                  <div className="h-20 flex-1 rounded-2xl bg-[linear-gradient(135deg,#bacf97,#f1f6e7)]" />
                  <div className="h-20 flex-1 rounded-2xl bg-[linear-gradient(135deg,#e0d6c3,#faf7ef)]" />
                </div>
              </div>
            </div>

            <div className="px-5 pb-5 pt-4 text-left">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-lg font-bold leading-tight text-[#243017]">
                    Fig and Olive Crackers, Fig and Olive
                  </p>
                  <p className="mt-1 text-sm text-[#728062]">Lesley Stowe</p>
                </div>
                <div className="rounded-2xl bg-[#f2f5ea] px-3 py-2 text-right">
                  <div className="text-lg font-black text-[#31411d]">
                    46/100
                  </div>
                  <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#8a965d]">
                    Avoid
                  </div>
                </div>
              </div>

              <div className="mt-4 rounded-[1.7rem] border border-[#e7e9de] bg-[#fbfcf8] p-4">
                <div className="flex items-center gap-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#e9efcf] text-sm font-semibold text-[#3e4c22]">
                    O
                  </div>
                  <p className="text-sm font-semibold text-[#33401f]">
                    Oliver says
                  </p>
                </div>
                <p className="mt-3 text-sm leading-6 text-[#66705d]">
                  This product&apos;s score is pulled down by processed sugars
                  and additives. The app highlights the ingredients that matter
                  most so users can compare options quickly and confidently.
                </p>
              </div>

              <div className="mt-4 grid grid-cols-3 gap-3 text-center text-sm">
                {["Ingredients", "Alternatives", "Notes"].map((item, index) => (
                  <div
                    key={item}
                    className="rounded-2xl bg-[#f4f6ef] px-3 py-4"
                  >
                    <div className="text-lg font-black text-[#31411d]">
                      {index + 1}
                    </div>
                    <div className="mt-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#8a965d]">
                      {item}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="pointer-events-none absolute inset-x-6 bottom-8 hidden h-24 rounded-4xl bg-[radial-gradient(circle_at_center,rgba(122,143,74,0.16),transparent_62%)] blur-2xl sm:block" />

      <div className="absolute bottom-16 left-1/2 hidden w-full max-w-5xl -translate-x-1/2 gap-4 px-10 lg:flex">
        {galleryCards.map((card, index) => (
          <div
            key={card.title}
            className={`w-1/4 rounded-4xl border border-white/70 bg-white/55 p-3 shadow-[0_18px_50px_rgba(61,72,35,0.08)] backdrop-blur-sm transition duration-300 ${index === 2 ? "translate-y-3 scale-105" : ""}`}
          >
            <div
              className={`h-32 rounded-3xl bg-linear-to-br ${card.tone}`}
            />
            <div className="px-1 pb-1 pt-3 text-left">
              <div className="text-sm font-semibold text-[#243017]">
                {card.title}
              </div>
              <div className="mt-1 flex items-center justify-between text-xs text-[#728062]">
                <span>{card.rating}</span>
                <span className="rounded-full bg-[#f2f5ea] px-2 py-1 font-semibold text-[#566246]">
                  {card.label}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PhoneMockup;
