import { useEffect, useRef } from "react";
import { X, CirclePlay } from "lucide-react";

interface VideoModalProps {
  onClose: () => void;
  videoSrc?: string;
}

function VideoModal({ onClose, videoSrc }: VideoModalProps) {

  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;

    if (dialog && !dialog.open) {
      dialog.showModal();
    }
  }, []);

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      aria-labelledby="video-title"
      className="fixed inset-0 m-auto w-11/12 max-w-3xl max-h-[90dvh] overflow-y-auto rounded-2xl bg-white p-5 shadow-2xl backdrop:bg-primary/70"
    >

      {/* Modal Header */}
      <div className="flex items-center justify-between mb-4">

        <h2
          id="video-title"
          className="text-xl font-bold text-primary"
        >
          تعرّف على عون
        </h2>

        <button
          type="button"
          onClick={() => dialogRef.current?.close()}
          className="p-2 rounded-full text-primary hover:bg-purple-light transition-colors"
          aria-label="إغلاق الفيديو"
        >
          <X size={24} />
        </button>

      </div>

      {/* Video Content */}
      {videoSrc ? (
        <video
          controls
          playsInline
          preload="none"
          className="w-full aspect-video rounded-xl bg-primary"
        >
          <source src={videoSrc} type="video/mp4" />
          متصفحك لا يدعم تشغيل الفيديو.
        </video>
      ) : (
        <div className="w-full aspect-video rounded-xl bg-primary flex flex-col items-center justify-center gap-4 text-white">

          <CirclePlay size={64} strokeWidth={1.5} />

          <h3 className="text-2xl font-bold">
            عونك في كل اجتماع.
          </h3>

          <p className="text-white/70">
            الفيديو التعريفي قريبًا
          </p>

        </div>
      )}

    </dialog>
  );
}

export default VideoModal;