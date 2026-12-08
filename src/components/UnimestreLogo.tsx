export function UnimestreLogo() {
  return (
    <div className="flex flex-col items-center select-none">
      <div className="flex items-center gap-1.5">
        <svg
          width="30"
          height="32"
          viewBox="0 0 36 38"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <circle cx="8" cy="5.5" r="3" fill="#0088FF" />
          <circle cx="28" cy="5.5" r="3" fill="#0088FF" />
          <path
            d="M5 12V22C5 29.1797 10.8203 35 18 35C25.1797 35 31 29.1797 31 22V12H25V22C25 25.866 21.866 29 18 29C14.134 29 11 25.866 11 22V12H5Z"
            fill="#0088FF"
          />
        </svg>
        <div className="flex flex-col leading-none">
          <span className="text-[22px] font-bold tracking-tight text-[#0084FF] dark:text-[#38bdf8]">
            unimestre
          </span>
          <span className="text-[9.5px] tracking-[0.26em] text-[#4b7299] dark:text-slate-400 mt-0.5">
            gestão superior
          </span>
        </div>
      </div>
      <div className="mt-1 px-2.5 py-[1px] rounded-full border border-[#63a4e8]/60 text-[8px] font-medium text-[#2b6cb0] dark:text-sky-300 leading-tight">
        by Principia
      </div>
    </div>
  );
}
