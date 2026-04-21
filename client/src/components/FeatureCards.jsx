const FeatureCards = ({ features }) => {
  return (
    <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-3">
      {features.map((feature) => (
        <div
          key={feature.label}
          className="rounded-3xl border border-white/70 bg-white/70 p-5 text-left shadow-[0_12px_30px_rgba(63,75,34,0.07)] backdrop-blur-sm"
        >
          <div className="text-3xl font-black tracking-tighter text-[#31411d]">
            {feature.value}
          </div>
          <div className="mt-2 text-sm leading-6 text-[#66705d]">
            {feature.label}
          </div>
        </div>
      ))}
    </div>
  );
};

export default FeatureCards;
