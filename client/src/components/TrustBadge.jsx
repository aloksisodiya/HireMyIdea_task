const TrustBadge = ({ avatars, label }) => {
  return (
    <div className="flex items-center gap-3 rounded-full border border-white/70 bg-white/65 px-4 py-2 shadow-[0_8px_24px_rgba(63,75,34,0.08)] backdrop-blur-sm">
      <div className="flex -space-x-2">
        {avatars.map((avatar, index) => (
          <div
            key={avatar.initials}
            aria-hidden="true"
            className={`flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-gradient-to-br ${avatar.tint} text-[11px] font-semibold text-white shadow-sm`}
            style={{ zIndex: avatars.length - index }}
          >
            {avatar.initials}
          </div>
        ))}
      </div>
      <span className="text-xs font-medium text-[#728062]">{label}</span>
    </div>
  );
};

export default TrustBadge;
