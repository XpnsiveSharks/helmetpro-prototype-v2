import type { BusinessStep } from "../../../types/helmetPro";

interface BusinessSectionProps {
  heading: string;
  headingHighlight: string;
  steps: BusinessStep[];
}

interface BusinessStepItemProps {
  step: BusinessStep;
}

const BusinessStepItem = ({ step }: BusinessStepItemProps) => {
  return (
    <div className="group/step border-l border-white/10 pl-6 hover:border-highlight transition-colors duration-300">
      <span className="text-xs font-bold text-highlight tracking-widest uppercase mb-2 block transition-transform duration-300 group-hover/step:translate-x-1">
        {step.step}
      </span>
      <h3 className="text-xl font-bold text-textPrimary mb-2">{step.title}</h3>
      <p className="text-textSecondary text-sm font-light">
        {step.description}
      </p>
    </div>
  );
};

export const BusinessSection = ({
  heading,
  headingHighlight,
  steps,
}: BusinessSectionProps) => {
  return (
    <section
      id="business"
      className="lg:px-12 lg:py-20 overflow-hidden group/section bg-bgMain w-full border-white/5 border-t pt-16 pr-6 pb-16 pl-6 relative"
    >
      {/* Decorative Background */}
      <div
        className="absolute inset-0 overflow-hidden pointer-events-none"
        aria-hidden="true"
      >
        <div className="absolute top-[20%] left-[10%] w-[40vw] h-[40vw] bg-bgSecondary/50 rounded-full blur-[120px] mix-blend-screen opacity-20"></div>
        <div className="absolute bottom-0 right-0 w-[30vw] h-[30vw] bg-accentBlue/10 rounded-full blur-[100px] mix-blend-screen opacity-0 group-hover/section:opacity-100 transition-opacity duration-1000"></div>
      </div>

      <div className="z-10 max-w-[90rem] mx-auto relative">
        <div className="max-w-6xl">
          <h2 className="text-3xl md:text-5xl mb-12 font-bold text-textPrimary font-obviously">
            {heading} <span className="text-highlight">{headingHighlight}</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {steps.map((step) => (
              <BusinessStepItem key={step.title} step={step} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
