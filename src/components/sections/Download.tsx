import { Download as DownloadIcon } from "lucide-react";

function Download() {
  return (
    <section
      id="download"
      aria-labelledby="download-title"
      className="py-8 scroll-mt-24"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="relative overflow-hidden rounded-3xl bg-linear-to-l from-primary via-primary to-[#403773] px-6 sm:px-10 py-8">

          {/* Decorative Circles */}
          <div
            aria-hidden="true"
            className="absolute -bottom-32 -end-20 w-64 h-64 rounded-full border border-white/10 pointer-events-none"
          />

          <div
            aria-hidden="true"
            className="absolute -bottom-24 -end-12 w-48 h-48 rounded-full border border-white/10 pointer-events-none"
          />

          {/* Section Content */}
          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">

            {/* Text */}
            <div className="text-center md:text-start">

              <h2
                id="download-title"
                className="text-2xl sm:text-3xl font-bold text-white"
              >
                جرّب عون الآن
              </h2>

              <p className="mt-2 text-base sm:text-lg text-white/80">
                اجتماعات أكثر تنظيمًا، وقرارات أسرع.
              </p>

            </div>

            {/* Download Button */}
            <div className="flex flex-col items-center gap-2 shrink-0">

              <button
                type="button"
                disabled
                className="inline-flex items-center justify-center gap-3 rounded-full bg-accent px-8 py-3 font-semibold text-primary disabled:cursor-not-allowed"
              >
                <DownloadIcon size={22} />
                حمّل التطبيق
              </button>

              <span className="text-xs text-white/80">
                متاح قريبًا
              </span>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

export default Download;