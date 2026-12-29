import { useState, useEffect } from "react";

import {
  Mic,
  FileText,
  ListChecks,
  Check,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
} from "lucide-react";

import { motion, AnimatePresence } from "motion/react";
const screens = [
  {
    title: "تسجيل الاجتماعات",
    icon: Mic,
  },
  {
    title: "التلخيص الذكي",
    icon: FileText,
  },
  {
    title: "متابعة المهام",
    icon: ListChecks,
  },
];

function PhonePreview() {
  const [activeScreen, setActiveScreen] = useState(0);

  const [isPlaying, setIsPlaying] = useState(
    () => !window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );

  // Next Screen
  const nextScreen = () => {
    setIsPlaying(false);
    setActiveScreen((prev) => (prev + 1) % screens.length);
  };

  // Previous Screen
  const previousScreen = () => {
    setIsPlaying(false);
    setActiveScreen((prev) => (prev - 1 + screens.length) % screens.length);
  };

  // Auto Slider
  useEffect(() => {
    if (!isPlaying) return;

    const timer = setTimeout(() => {
      setActiveScreen((prev) => (prev + 1) % screens.length);
    }, 1700);

    return () => clearTimeout(timer);
  }, [activeScreen, isPlaying]);

  const CurrentIcon = screens[activeScreen].icon;
  return (
    <div className="flex flex-col items-center gap-4 overflow-x-hidden">
      {/* Phone Container */}
      <div className="relative w-full flex items-center justify-center py-8 px-3 sm:px-8 overflow-hidden">
        {/* Background Circle */}
        <div
          className="absolute phone-background pointer-events-none"
          aria-hidden="true"
        />

        {/* Phone Frame */}
        <div className="phone-frame relative w-64 max-w-full h-[500px] rounded-[36px] border-[7px] border-primary bg-white overflow-hidden">
          {/* Phone Camera */}
          <div className="absolute top-2 left-1/2 -translate-x-1/2 w-20 h-4 rounded-full bg-primary" />

          {/* Animated Phone Content */}
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={activeScreen}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{
                duration: 0.25,
                ease: "easeInOut",
              }}
              className="pt-12 px-4"
            >
              {/* App Name */}
              <h2 className="text-center text-2xl font-bold text-primary">
                عون
              </h2>

              {/* Screen Title */}
              <div className="flex items-center justify-center gap-2 mt-5 text-secondary">
                <CurrentIcon size={20} />

                <h3 className="font-semibold">{screens[activeScreen].title}</h3>
              </div>

              {/* Recording Screen */}
              {activeScreen === 0 && (
                <div className="flex flex-col items-center gap-8 mt-12">
                  <div className="w-36 h-36 rounded-full bg-purple-light flex items-center justify-center">
                    <div className="flex items-center gap-1.5">
                      {[16, 30, 48, 64, 48, 30, 16].map((height, index) => (
                        <div
                          key={index}
                          className="w-2 rounded-full bg-secondary"
                          style={{ height }}
                        />
                      ))}
                    </div>
                  </div>

                  <p className="font-english text-3xl font-semibold">
                    00:12:36
                  </p>

                  <div className="w-14 h-14 rounded-full bg-secondary flex items-center justify-center text-white">
                    <Mic size={26} />
                  </div>
                </div>
              )}

              {/* Summary Screen */}
              {activeScreen === 1 && (
                <div className="mt-8 space-y-4">
                  {["أهم الأفكار", "القرارات", "الخطوات القادمة"].map(
                    (item) => (
                      <div
                        key={item}
                        className="rounded-xl bg-purple-light p-4 space-y-3"
                      >
                        <h4 className="font-semibold text-sm">{item}</h4>

                        <div className="h-2 w-full rounded-full bg-secondary/20" />

                        <div className="h-2 w-3/4 rounded-full bg-secondary/20" />
                      </div>
                    ),
                  )}
                </div>
              )}

              {/* Tasks Screen */}
              {activeScreen === 2 && (
                <div className="mt-8 space-y-3">
                  {[
                    "تجهيز التصميم",
                    "مراجعة الملخص",
                    "تطوير الواجهات",
                    "إعداد التقرير",
                  ].map((task, index) => (
                    <div
                      key={task}
                      className="flex items-center gap-3 rounded-xl bg-purple-light p-3"
                    >
                      <div
                        className={`w-5 h-5 shrink-0 rounded-md flex items-center justify-center ${
                          index < 2
                            ? "bg-secondary text-white"
                            : "border border-secondary"
                        }`}
                      >
                        {index < 2 && <Check size={14} />}
                      </div>

                      <span className="text-sm font-medium">{task}</span>
                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Navigation Controls */}
      <div className="flex items-center justify-center gap-2">
        {/* Previous Screen */}
        <button
          type="button"
          onClick={previousScreen}
          aria-label="الشاشة السابقة"
          className="w-11 h-11 rounded-xl bg-purple-light text-secondary flex items-center justify-center hover:bg-secondary hover:text-white transition-colors"
        >
          <ChevronRight size={22} />
        </button>

        {/* Navigation Dots */}
        <div className="flex items-center gap-1">
          {screens.map((screen, index) => (
            <button
              key={screen.title}
              type="button"
              aria-label={screen.title}
              aria-pressed={activeScreen === index}
              onClick={() => {
                setIsPlaying(false);
                setActiveScreen(index);
              }}
              className="min-w-11 min-h-11 flex items-center justify-center"
            >
              <span
                className={`h-2 rounded-full transition-all duration-300 ${
                  activeScreen === index
                    ? "w-7 bg-secondary"
                    : "w-2 bg-secondary/25"
                }`}
              />
            </button>
          ))}
        </div>

        {/* Next Screen */}
        <button
          type="button"
          onClick={nextScreen}
          aria-label="الشاشة التالية"
          className="w-11 h-11 rounded-xl bg-purple-light text-secondary flex items-center justify-center hover:bg-secondary hover:text-white transition-colors"
        >
          <ChevronLeft size={22} />
        </button>
      </div>

      {/* Current Screen Label */}
      <div className="flex items-center justify-center gap-3">
        <p
          className="font-medium text-primary"
          aria-live={isPlaying ? "off" : "polite"}
        >
          {screens[activeScreen].title}
        </p>

        {/* Pause & Play */}
        <button
          type="button"
          onClick={() => setIsPlaying((prev) => !prev)}
          aria-label={
            isPlaying ? "إيقاف التبديل التلقائي" : "استئناف التبديل التلقائي"
          }
          className="w-11 h-11 rounded-full text-secondary flex items-center justify-center hover:bg-purple-light transition-colors"
        >
          {isPlaying ? <Pause size={18} /> : <Play size={18} />}
        </button>
      </div>
    </div>
  );
}

export default PhonePreview;
