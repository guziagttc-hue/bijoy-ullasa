
export default function StickyAd() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-t border-gray-200 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)] py-2 px-4 animate-fade-in">
      <div className="max-w-md mx-auto flex flex-col items-center justify-center">
        <span className="text-[10px] text-gray-400 uppercase tracking-widest mb-1">
          Sponsored Advertisement
        </span>
        <a
          href="https://www.effectivegatecpm.com/xiedchkt?key=56bb4992d3fac02fe4ed2b9ac12a121d"
          target="_blank"
          rel="noopener noreferrer"
          className="w-full h-[60px] bg-gradient-to-r from-gray-50 to-gray-100 rounded-lg border-2 border-dashed border-gray-300 flex items-center justify-center overflow-hidden relative group cursor-pointer hover:border-bdRed/30 hover:bg-red-50 transition-all hover:shadow-md no-underline"
        >
          <div className="text-center flex flex-col items-center justify-center z-10">
            <p className="text-sm font-black text-gray-700 tracking-wide group-hover:text-bdRed transition-colors flex items-center gap-2">
              🎁 স্পেশাল অফার দেখুন
            </p>
            <span className="text-[10px] text-gray-500 font-medium group-hover:text-gray-700 bg-white/50 px-2 rounded-full mt-0.5">
              এখানে ক্লিক করুন
            </span>
          </div>
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>
        </a>
      </div>
    </div>
  );
}
