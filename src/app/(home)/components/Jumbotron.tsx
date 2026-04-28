import Link from "next/link";

const Jumbotron = () => {
  return (
    <section className="jumbotron-bg relative flex min-h-[560px] items-center justify-center text-center text-white">
      <div className="absolute inset-0 bg-black/55" />

      <div className="relative z-10 container mx-auto px-4 py-24">
        <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-white/70">
          Makassar, South Sulawesi
        </p>
        <h1 className="mb-5 text-5xl font-bold leading-tight md:text-7xl">
          Grestelina Hospital
        </h1>
        <p className="mx-auto mb-10 max-w-xl text-lg text-white/85 md:text-xl">
          Compassionate care, trusted healing — serving our community since 1998.
        </p>
        <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
          <Link
            href="/#aboutus"
            className="rounded-full bg-white px-8 py-3 font-semibold text-blue-900 transition hover:bg-blue-50"
          >
            Learn More
          </Link>
          <Link
            href="/#services"
            className="rounded-full border border-white/60 px-8 py-3 font-semibold text-white transition hover:bg-white/10"
          >
            Our Services
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Jumbotron;
