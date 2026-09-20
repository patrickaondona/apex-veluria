const steps = [
  {
    step: "01",
    title: "Discovery",
    text: "Deep operational audit and stakeholder interviews.",
  },
  {
    step: "02",
    title: "Execution",
    text: "Tailored operations, staffing, and vendor orchestration.",
  },
  {
    step: "03",
    title: "Optimization",
    text: "Continuous improvement with analytics and reporting.",
  },
];

export function Process() {
  return (
    <section id="process" className="border-t border-white/10 bg-[#0f0f0f]">
      <div className="mx-auto max-w-6xl px-6 py-20">
        <div className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr]">
          <div>
            <p className="text-xs uppercase tracking-[0.4em] text-stone-400">
              Our Process
            </p>
            <h2 className="font-heading text-3xl text-white">
              Building legacy through precision
            </h2>
            <p className="mt-4 text-sm leading-6 text-stone-400">
              Every engagement is designed to create continuity of care,
              elevated standards, and a lasting impression for occupants.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {steps.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-white/10 bg-[#121212] p-6"
              >
                <p className="font-heading text-3xl text-[var(--brand)]">
                  {item.step}
                </p>
                <h3 className="mt-4 text-lg text-white">{item.title}</h3>
                <p className="mt-3 text-sm leading-6 text-stone-400">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
