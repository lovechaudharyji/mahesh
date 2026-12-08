const companies = [
  "Dazzel Digital Private Limited",
  "Navkar Medical Agency",
  "Thinkwp Labs",
  "Butterfly Cafe Bar And Restaurant",
  "Lotus Developers",
  "Supplement Mentor",
  "Silky Enterprises",
  "Golecha Overseas",
  "Admire Furnishing India Private Limited",
  "Akhshar Overseas",
  "Trip 21",
  "Treepot Decors",
  "Shree Balaji International",
  "Nayak Enterprises",
  "House Of Calvore",
];

export function SocialProof() {
  return (
    <section className="border-y border-line bg-page py-14">
      <div className="px-14 sm:px-24 lg:px-28">
        <p className="mb-8 text-center text-[12px] font-semibold uppercase tracking-[0.2em] text-muted">
          Trusted by 100+ businesses across India &amp; globally
        </p>

        <div className="overflow-hidden">
          <div className="flex w-max animate-[marquee_180s_linear_infinite] gap-14 whitespace-nowrap motion-reduce:animate-none">
            {[...companies, ...companies].map((name, i) => (
              <span
                key={`${name}-${i}`}
                className="font-heading text-2xl font-bold tracking-tight text-navy/35"
              >
                {name}.
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
