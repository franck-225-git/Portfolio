export default function ServicesSection({ services }) {
  return (
    <section id="services" className="scroll-mt-20 py-14">
      <h2 className="max-w-[20ch] font-display text-[clamp(28px,3.6vw,40px)] font-medium leading-[1.1] tracking-[-0.02em]">
        Comment je peux vous aider
      </h2>

      <ul className="mt-12 grid gap-x-10 gap-y-8 min-[620px]:grid-cols-2 min-[940px]:grid-cols-4">
        {services.map((service) => (
          <li key={service.title} className="border-t border-hairline pt-5">
            <h3 className="font-display text-[17px] font-medium leading-[1.3] text-ink">
              {service.title}
            </h3>
            <p className="mt-3 text-[15px] leading-[1.6] text-body">
              {service.description}
            </p>
            <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-2 font-mono text-xs text-muted">
              {service.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </section>
  );
}
