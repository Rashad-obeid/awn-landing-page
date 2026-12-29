import { features } from "../../data/features";

function Features() {
  return (
    <section
      id="features"
      aria-labelledby="features-title"
      className="py-8 lg:py-12 scroll-mt-24"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Heading */}
        <div className="text-center mb-8">

          <h2
            id="features-title"
            className="text-3xl sm:text-4xl font-bold text-primary"
          >
            أبرز مميزات عون
          </h2>

        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">

          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <article
                key={feature.id}
                className="flex items-center gap-4 bg-surface/90 border border-purple-light rounded-2xl p-4 shadow-sm transition-all duration-300 hover:shadow-md motion-safe:hover:-translate-y-1"
              >

                {/* Feature Icon */}
                <div
                  className={`w-12 h-12 shrink-0 rounded-xl flex items-center justify-center ${
                    feature.id === 6
                      ? "bg-coral-light text-accent"
                      : "bg-purple-light text-secondary"
                  }`}
                >
                  <Icon
                    size={25}
                    strokeWidth={1.8}
                    aria-hidden="true"
                  />
                </div>

                {/* Feature Title */}
                <h3 className="text-base sm:text-lg font-semibold text-primary">
                  {feature.title}
                </h3>

              </article>
            );
          })}

        </div>

      </div>
    </section>
  );
}

export default Features;