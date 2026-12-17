const TICKER_ITEMS = [
  "EMERGE'27",
  "CIRCULAR ECONOMY FOR CREATIVITY",
  "21–22 JANUARY 2027",
  "INDIVIDUAL REGISTRATION • ₹99 • SINGLE TRACK",
  "POWERED BY E-CELL BVRIT",
  "B V RAJU INSTITUTE OF TECHNOLOGY",
  "IDEA → CONTENT → ATTENTION → COMMUNITY",
  "COLLABORATION → OPPORTUNITY → NEW IDEAS",
  "PROUD SPONSORS: GOOGLE FOR STARTUPS • SVES • T-HUB • AWS",
  "CREATIVITY DOESN'T END AT CREATION",
];

export default function ToolMarquee() {
  const doubled = [...TICKER_ITEMS, ...TICKER_ITEMS];

  return (
    <div className="marquee border-y border-[#19C9E8]/15 bg-[#010817]/85 backdrop-blur-xl select-none overflow-hidden relative z-20">
      <div className="marquee-track">
        {doubled.map((item, i) => (
          <div key={i} className="flex items-center gap-6">
            <span className="marquee-text hover:text-[#19C9E8] transition-colors">
              {item}
            </span>
            <span className="text-[#FF8A1F] text-xs">✦</span>
          </div>
        ))}
      </div>
    </div>
  );
}
