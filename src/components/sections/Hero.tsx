import { useState } from "react";
import { Download, CirclePlay } from "lucide-react";
import { motion } from "motion/react";

import PhonePreview from "../ui/PhonePreview";
import VideoModal from "../ui/VideoModal";

function Hero() {
  const [showVideo, setShowVideo] = useState(false);

  return (
    <section className="relative py-10 lg:py-14">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-8 lg:gap-12">

          {/* Hero Content */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="text-center lg:text-start space-y-6"
          >

            {/* Main Title */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight text-primary">

              <span className="text-secondary">
                عونك
              </span>

              {" "}في كل اجتماع.

            </h1>

            {/* Description */}
            <p className="text-lg sm:text-xl leading-relaxed text-primary/80 max-w-xl mx-auto lg:mx-0">
              سجّل اجتماعك، ودع عون يساعدك على تحويل الحديث
              إلى ملخصات ومهام قابلة للتنفيذ.
            </p>

            {/* Hero Actions */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-5">

              {/* Download Button */}
              <a
                href="#download"
                className="inline-flex items-center justify-center gap-3 rounded-full bg-accent px-9 py-4 text-lg font-semibold text-primary shadow-lg shadow-accent/20 hover:bg-accent/85 transition-colors duration-300"
              >
                <Download size={23} />
                حمّل التطبيق
              </a>

              {/* Video Button */}
              <button
                type="button"
                onClick={() => setShowVideo(true)}
                className="inline-flex items-center justify-center gap-2 py-3 font-medium text-secondary hover:text-primary transition-colors duration-300"
              >
                <CirclePlay size={23} />
                شاهد عون في دقيقة
              </button>

            </div>

          </motion.div>

          {/* Phone Preview */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative"
          >
            <PhonePreview />
          </motion.div>

        </div>

      </div>

      {/* Video Modal */}
      {showVideo && (
        <VideoModal
          onClose={() => setShowVideo(false)}
        />
      )}

    </section>
  );
}

export default Hero;