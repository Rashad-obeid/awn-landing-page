import { steps } from "../../data/steps";

function HowItWorks() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="steps-title"
      className="py-8 lg:py-10 scroll-mt-24"
    >
      <div className="max-w-3xl mx-auto px-4 sm:px-6">

        {/* Section Heading */}
        <h2
          id="steps-title"
          className="text-center text-2xl sm:text-3xl font-bold text-primary mb-8"
        >
          كيف يعمل عون؟
        </h2>

        {/* Steps Container */}
        <div className="relative grid grid-cols-3 gap-3 sm:gap-8">

          {/* Connecting Line */}
          <div
            aria-hidden="true"
            className="absolute top-9 sm:top-11 inset-x-[16.67%] border-t-2 border-dashed border-secondary/25"
          />

          {steps.map((step) => {
            const Icon = step.icon;

            return (
              <div
                key={step.id}
                className="relative flex flex-col items-center text-center"
              >

                {/* Icon Circle */}
                <div className="w-18 h-18 sm:w-22 sm:h-22 rounded-full bg-linear-to-br from-surface to-purple-light border border-secondary/10 shadow-sm flex items-center justify-center transition-transform duration-300 motion-safe:hover:scale-105">

                  <Icon
                    size={32}
                    strokeWidth={1.7}
                    className="text-secondary"
                    aria-hidden="true"
                  />

                </div>

                {/* Step Title */}
                <h3 className="mt-3 text-lg sm:text-xl font-bold text-primary">
                  {step.title}
                </h3>

                {/* Step Description */}
                <p className="mt-1 text-sm text-primary/70">
                  {step.description}
                </p>

              </div>
            );
          })}

        </div>

      </div>
    </section>
  );
}

export default HowItWorks;