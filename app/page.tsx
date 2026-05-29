import MockupImage from "./components/MockupImage";
import {
  businessDescription,
  businessEmail,
  businessName,
  businessPhoneDisplay,
  businessPhoneE164,
  serviceAreas,
  siteUrl,
} from "./seo";

type Service = {
  id: string;
  name: string;
  description: string;
};

type ValuePoint = {
  title: string;
  description: string;
};

type Review = {
  quote: string;
  name: string;
  city: string;
};

const hasRealPhoneNumber = true;
const callNowHref = hasRealPhoneNumber ? `tel:${businessPhoneE164}` : "#quote-form";

const trustSignals = [
  { label: "Locally Owned", mark: "LO" },
  { label: "Free Estimates", mark: "FE" },
  { label: "Eco Conscious Cleaning", mark: "EC" },
  { label: "Residential and Commercial", mark: "RC" },
  { label: "Satisfaction Guaranteed", mark: "SG" },
];

const services: Service[] = [
  {
    id: "01",
    name: "Driveway Cleaning",
    description:
      "Lift embedded dirt, tire marks, and discoloration to restore a cleaner first impression.",
  },
  {
    id: "02",
    name: "House Washing",
    description:
      "Low-pressure soft washing designed to clean siding and painted exteriors with care.",
  },
  {
    id: "03",
    name: "Patio and Deck Cleaning",
    description:
      "Refresh outdoor spaces by removing buildup so your patio or deck feels ready to use again.",
  },
  {
    id: "04",
    name: "Fence Cleaning",
    description:
      "Clean weathered fencing and prep surfaces before sealing or fence painting services.",
  },
  {
    id: "05",
    name: "Sidewalk Cleaning",
    description:
      "Brighten walkways and entry paths while helping reduce slick surface buildup.",
  },
  {
    id: "06",
    name: "Commercial Exterior Cleaning",
    description:
      "Keep small commercial properties and storefront exteriors clean, polished, and welcoming.",
  },
];

const valuePoints: ValuePoint[] = [
  {
    title: "Eco-conscious cleaning approach",
    description:
      "Our methods are effective on grime and mindful of nearby landscaping and outdoor spaces.",
  },
  {
    title: "Professional equipment",
    description:
      "Commercial-grade tools help us deliver consistent, high-quality results across surfaces.",
  },
  {
    title: "Careful treatment of surfaces",
    description:
      "Pressure and technique are adjusted to match each material and reduce avoidable damage risk.",
  },
  {
    title: "Reliable scheduling",
    description:
      "You receive clear appointment windows and dependable arrival times for your service.",
  },
  {
    title: "Clear communication",
    description:
      "From quote to completion, updates stay clear and straightforward so there are no surprises.",
  },
  {
    title: "No mess left behind",
    description:
      "Cleanup is part of every visit so your property is left neat, clean, and ready to enjoy.",
  },
];

const pricingItems = [
  "Driveways starting at $99",
  "Patios starting at $79",
  "House washing starting at $199",
  "Commercial quotes available",
];

const reviews: Review[] = [
  {
    quote:
      "Scheduling was simple and they arrived exactly when promised. Our driveway looked dramatically cleaner in one visit.",
    name: "Lauren M.",
    city: "Prosper, TX",
  },
  {
    quote:
      "Great communication, fair pricing, and excellent work. The patio and sidewalk looked noticeably brighter when they finished.",
    name: "David R.",
    city: "Frisco, TX",
  },
  {
    quote:
      "Professional crew and very respectful of our property. They cleaned up everything and followed through on every detail.",
    name: "Ashley T.",
    city: "McKinney, TX",
  },
];

const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": ["LocalBusiness", "HomeAndConstructionBusiness"],
  "@id": `${siteUrl}/#localbusiness`,
  name: businessName,
  url: siteUrl,
  telephone: businessPhoneE164,
  email: businessEmail,
  priceRange: "$$",
  description: businessDescription,
  areaServed: serviceAreas.map((city) => ({
    "@type": "City",
    name: `${city}, TX`,
  })),
  serviceType: services.map((service) => service.name),
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Exterior cleaning services",
    itemListElement: services.map((service) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: service.name,
        description: service.description,
        areaServed: "North Texas",
        provider: {
          "@id": `${siteUrl}/#localbusiness`,
        },
      },
    })),
  },
};

// Replace these filenames with your real files in: public/images/green-experience/
const serviceVisuals = [
  {
    title: "House Washing",
    src: "/images/green-experience/house-washing.jpg",
    fallback: "House washing photo placeholder",
  },
  {
    title: "Professional Equipment",
    src: "/images/green-experience/equipment.jpg",
    fallback: "Equipment photo placeholder",
  },
  {
    title: "Local Team",
    src: "/images/green-experience/team-or-owner.jpg",
    fallback: "Team or owner photo placeholder",
  },
];

// Featured transformation image files in: public/images/green-experience/
const featuredTransformation = {
  beforeSrc: "/images/green-experience/driveway-before.png",
  afterSrc: "/images/green-experience/driveway-after.png",
  beforeCandidates: [
    "/images/green-experience/driveway_before.png",
    "/image/green-experience/driveway_before.png",
    "/image/green-experience/driveway-before.png",
    "/images/green-experience/driveway_before.jpg",
    "/image/green-experience/driveway_before.jpg",
    "/images/green-experience/driveway-before.jpg",
    "/image/green-experience/driveway-before.jpg",
  ],
  afterCandidates: [
    "/images/green-experience/driveway_after.png",
    "/image/green-experience/driveway_after.png",
    "/image/green-experience/driveway-after.png",
    "/images/green-experience/driveway_after.jpg",
    "/image/green-experience/driveway_after.jpg",
    "/images/green-experience/driveway-after.jpg",
    "/image/green-experience/driveway-after.jpg",
  ],
};

function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow?: string;
  title: string;
  description: string;
}) {
  return (
    <div className="animate-fade-in-up">
      {eyebrow ? (
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-700">
          {eyebrow}
        </p>
      ) : null}
      <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 md:text-4xl">
        {title}
      </h2>
      <p className="mt-3 max-w-3xl text-slate-600 md:text-lg">{description}</p>
    </div>
  );
}

function CTAButtons() {
  return (
    <div className="mt-8 flex flex-col gap-3 sm:flex-row">
      <a
        href="#quote-form"
        className="inline-flex w-full items-center justify-center rounded-xl bg-emerald-600 px-6 py-3.5 text-base font-semibold text-white shadow-lg shadow-emerald-300/50 transition duration-300 hover:-translate-y-0.5 hover:bg-emerald-700 sm:w-auto"
      >
        Request a Free Quote
      </a>
      <a
        href={callNowHref}
        className="inline-flex w-full items-center justify-center rounded-xl border border-slate-300 bg-white px-6 py-3.5 text-base font-semibold text-slate-800 transition duration-300 hover:-translate-y-0.5 hover:border-emerald-400 hover:text-emerald-700 sm:w-auto"
      >
        Call Now
      </a>
    </div>
  );
}

export default function Home() {
  return (
    <div className="relative overflow-x-clip bg-slate-50 text-slate-900">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(localBusinessJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <div className="pointer-events-none absolute -top-20 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-emerald-200/50 blur-3xl" />
      <header className="sticky top-0 z-40 border-b border-slate-200/70 bg-white/80 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 md:px-6 lg:px-8">
          <a href="#" className="text-lg font-extrabold tracking-tight text-slate-950">
            {businessName}
          </a>
          <div className="hidden items-center gap-6 text-sm font-semibold text-slate-600 md:flex">
            <a href="#services" className="transition hover:text-emerald-700">
              Services
            </a>
            <a href="#results" className="transition hover:text-emerald-700">
              Results
            </a>
            <a href="#service-areas" className="transition hover:text-emerald-700">
              Areas
            </a>
            <a href="#quote-form" className="transition hover:text-emerald-700">
              Free Quote
            </a>
          </div>
          <a
            href={callNowHref}
            className="hidden rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-800 md:inline-flex"
          >
            Call Now
          </a>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 pb-24 md:px-6 lg:px-8">
        <section className="grid gap-10 rounded-3xl border border-emerald-100 bg-gradient-to-br from-emerald-50 via-white to-emerald-100/40 px-4 py-10 shadow-sm md:grid-cols-2 md:items-center md:px-8 md:py-14">
          <div className="animate-fade-in-up">
            <p className="inline-flex rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-sm font-semibold text-emerald-700">
              A Green Expectation | Exterior Cleaning in North Texas
            </p>
            <h1 className="mt-4 text-4xl font-extrabold leading-tight tracking-tight text-slate-950 md:text-6xl">
              Restore Your Curb Appeal With Professional Exterior Cleaning
            </h1>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-slate-600 md:text-xl">
              A Green Expectation helps homeowners and businesses across Frisco,
              Prosper, McKinney, and North Texas remove dirt, stains, mildew, and
              buildup from driveways, patios, siding, fences, and outdoor surfaces.
            </p>
            <CTAButtons />
          </div>

          <div className="animate-fade-in-up overflow-hidden rounded-3xl border border-white/80 bg-gradient-to-br from-emerald-100 via-white to-slate-200 p-4 shadow-2xl shadow-slate-300/40 md:p-5">
            {/* Replace hero image filename here if needed:
                /images/green-experience/hero-pressure-washing.png */}
            <div className="relative">
              <MockupImage
                src="/images/green-experience/hero-pressure-washing.png"
                srcCandidates={[
                  "/image/green-experience/hero-pressure-washing.png",
                  "/images/green-experience/hero-pressure-washing.jpg",
                  "/image/green-experience/hero-pressure-washing.jpg",
                ]}
                alt="Pressure washing service in North Texas"
                containerClassName="aspect-[4/3] rounded-2xl border border-white/70 shadow-xl"
                imageClassName="brightness-[0.92]"
                fallbackLabel="Hero pressure washing image placeholder"
                priority
                sizes="(max-width: 768px) 100vw, 45vw"
              />
              <div className="absolute bottom-4 left-4 max-w-[18rem] rounded-xl border border-white/70 bg-white/92 px-4 py-3 shadow-lg backdrop-blur md:bottom-6 md:left-6">
                <p className="text-sm font-bold text-slate-900">Fast Free Estimates</p>
                <p className="mt-1 text-xs font-medium leading-relaxed text-slate-600">
                  Pressure washing, soft washing, and exterior cleaning across
                  North Texas.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="mt-5 rounded-2xl border border-slate-200/90 bg-white px-4 py-5 shadow-md shadow-slate-200/40 md:px-6 md:py-6">
          <ul className="grid gap-3 md:grid-cols-5">
            {trustSignals.map((signal) => (
              <li
                key={signal.label}
                className="flex items-center gap-3 rounded-xl border border-slate-100 bg-gradient-to-b from-white to-slate-50 px-3 py-3 text-sm font-semibold text-slate-700"
              >
                <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-[10px] font-bold text-emerald-700">
                  {signal.mark}
                </span>
                <span>{signal.label}</span>
              </li>
            ))}
          </ul>
        </section>

        <section id="services" className="py-16 md:py-20">
          <SectionHeading
            eyebrow="What We Clean"
            title="Exterior Cleaning Services"
            description="Homeowner-focused services designed to improve curb appeal, protect exterior surfaces, and keep your property looking cared for year-round."
          />
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              service.id === "01" ? (
                <article
                  key={service.name}
                  className="group relative min-h-[250px] overflow-hidden rounded-2xl border border-slate-200 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                >
                  <div className="absolute inset-0 transition duration-500 group-hover:scale-[1.04]">
                    <MockupImage
                      src="/images/green-experience/clean_driveway.png"
                      srcCandidates={[
                        "/image/green-experience/clean_driveway.png",
                        "/images/clean_driveway.png",
                        "/image/clean_driveway.png",
                        "/images/green-experience/clean_driveway.jpg",
                        "/image/green-experience/clean_driveway.jpg",
                      ]}
                      alt="Driveway Cleaning service by A Green Expectation"
                      containerClassName="h-full w-full"
                      imageClassName="object-cover"
                      fallbackLabel="Driveway cleaning card image placeholder"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-b from-slate-900/65 via-emerald-950/55 to-slate-950/80" />
                  <div className="relative z-10 flex h-full flex-col p-6">
                    <div className="inline-flex w-fit rounded-lg border border-white/35 bg-white/15 px-3 py-1 text-sm font-bold text-white backdrop-blur-sm">
                      {service.id}
                    </div>
                    <h3 className="mt-4 text-xl font-semibold text-white">{service.name}</h3>
                    <p className="mt-3 text-slate-100">{service.description}</p>
                    <a
                      href="#quote-form"
                      className="mt-5 inline-flex w-fit rounded-md border border-emerald-200/70 bg-emerald-400/20 px-3 py-1.5 text-sm font-semibold text-emerald-50 transition hover:bg-emerald-300/30"
                    >
                      Get a quote
                    </a>
                  </div>
                </article>
              ) : (
                <article
                  key={service.name}
                  className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                >
                  <div className="inline-flex rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-1 text-sm font-bold text-emerald-700">
                    {service.id}
                  </div>
                  <h3 className="mt-4 text-xl font-semibold text-slate-900">{service.name}</h3>
                  <p className="mt-3 text-slate-600">{service.description}</p>
                  <a
                    href="#quote-form"
                    className="mt-5 inline-flex text-sm font-semibold text-emerald-700 transition group-hover:text-emerald-800"
                  >
                    Get a quote
                  </a>
                </article>
              )
            ))}
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {serviceVisuals.map((visual) => (
              <article
                key={visual.title}
                className="rounded-2xl border border-slate-200 bg-white p-3 shadow-sm"
              >
                <MockupImage
                  src={visual.src}
                  alt={`${visual.title} in North Texas`}
                  containerClassName="aspect-[4/3] rounded-xl shadow-sm"
                  fallbackLabel={visual.fallback}
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <p className="mt-3 text-sm font-semibold text-slate-700">{visual.title}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="results" className="py-16 md:py-20">
          <SectionHeading
            eyebrow="Proof of Work"
            title="See the Difference Professional Exterior Cleaning Makes"
            description="From stained concrete to clean curb appeal, A Green Expectation helps homeowners restore the look of their property with professional exterior cleaning."
          />
          <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-4 shadow-md md:p-6">
            {/* Replace featured transformation filenames here if needed:
                /images/green-experience/driveway-before.png
                /images/green-experience/driveway-after.png */}
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <article className="rounded-2xl border border-slate-200 bg-white p-3 shadow-sm">
                <div className="relative">
                  <MockupImage
                    src={featuredTransformation.beforeSrc}
                    srcCandidates={featuredTransformation.beforeCandidates}
                    alt="Driveway cleaning before service"
                    containerClassName="aspect-[4/3] rounded-xl shadow-sm"
                    fallbackLabel="Before driveway photo placeholder"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                  <span className="absolute left-3 top-3 rounded-md bg-slate-900/80 px-2 py-1 text-xs font-semibold text-white">
                    Before
                  </span>
                </div>
              </article>
              <article className="rounded-2xl border border-slate-200 bg-white p-3 shadow-sm">
                <div className="relative">
                  <MockupImage
                    src={featuredTransformation.afterSrc}
                    srcCandidates={featuredTransformation.afterCandidates}
                    alt="Driveway cleaning after service"
                    containerClassName="aspect-[4/3] rounded-xl shadow-sm"
                    fallbackLabel="After driveway photo placeholder"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                  <span className="absolute left-3 top-3 rounded-md bg-emerald-700 px-2 py-1 text-xs font-semibold text-white">
                    After
                  </span>
                </div>
              </article>
            </div>
            <div className="mt-4 rounded-xl bg-slate-50 p-4">
              <p className="text-base font-semibold text-slate-900">
                Driveway Cleaning Transformation
              </p>
              <p className="mt-1 text-sm text-slate-600">
                A cleaner driveway, sharper lawn edges, and better curb appeal in
                one service.
              </p>
              <p className="mt-2 text-xs text-slate-500">
                Sample project visual shown for mockup purposes. Real customer photos
                can be added here.
              </p>
            </div>
          </div>
        </section>

        <section className="py-6 md:py-10">
          <SectionHeading
            eyebrow="Why Homeowners Choose Us"
            title="Professional, Careful, Reliable"
            description="We built A Green Expectation around dependable scheduling, clear communication, and work quality that is visible the same day."
          />
          <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {valuePoints.map((item) => (
              <article
                key={item.title}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-md"
              >
                <h3 className="text-lg font-semibold text-slate-900">{item.title}</h3>
                <p className="mt-2 text-slate-600">{item.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="rounded-2xl bg-slate-900 p-8 text-white shadow-xl md:p-12">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div>
              <h2 className="text-3xl font-bold tracking-tight">
                Ready for a cleaner home exterior?
              </h2>
              <p className="mt-2 max-w-2xl text-slate-300">
                Request a free quote today for pressure washing, house washing, patio
                cleaning, and more in the Prosper and Frisco area.
              </p>
            </div>
            <a
              href="#quote-form"
              className="inline-flex rounded-xl bg-emerald-500 px-6 py-3 font-semibold text-white transition hover:bg-emerald-400"
            >
              Request a Free Quote
            </a>
          </div>
        </section>

        <section className="py-16 md:py-20">
          <div className="rounded-2xl border border-emerald-200 bg-gradient-to-b from-white to-emerald-50 p-8 shadow-sm md:p-10">
            <SectionHeading
              eyebrow="Starting Rates"
              title="Pricing Preview"
              description="Transparent starting points for common services. Final pricing is based on exact property and surface conditions."
            />
            <div className="mt-6 grid gap-3 md:grid-cols-2">
              {pricingItems.map((item) => (
                <p
                  key={item}
                  className="rounded-lg border border-slate-200 bg-white px-4 py-3 text-base font-semibold text-slate-800"
                >
                  {item}
                </p>
              ))}
            </div>
            <p className="mt-4 text-sm text-slate-600">
              Final pricing depends on property size, surface condition, and service
              needs.
            </p>
          </div>
        </section>

        <section id="service-areas" className="py-2 md:py-6">
          <SectionHeading
            eyebrow="Where We Work"
            title="Service Areas Across North Texas"
            description="A Green Expectation serves homeowners throughout North Texas with consistent, high-quality exterior cleaning support."
          />
          <ul className="mt-6 flex flex-wrap gap-3">
            {serviceAreas.map((city) => (
              <li
                key={city}
                className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm"
              >
                {city}
              </li>
            ))}
          </ul>
        </section>

        <section className="py-16 md:py-20">
          <SectionHeading
            eyebrow="Recent Reviews"
            title="What Local Homeowners Say"
            description="Believable, experience-focused reviews that reflect how a great local service business earns repeat work."
          />
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {reviews.map((review) => (
              <article
                key={review.name}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <p className="text-slate-700">&quot;{review.quote}&quot;</p>
                <p className="mt-4 text-sm font-semibold text-slate-900">{review.name}</p>
                <p className="text-sm text-slate-500">{review.city}</p>
              </article>
            ))}
          </div>
        </section>

        <section
          id="quote-form"
          className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-200 md:p-10"
        >
          <SectionHeading
            eyebrow="Get Started"
            title="Request a Free Quote"
            description="Tell A Green Expectation about your property and we will follow up with a clear, no-obligation estimate."
          />
          <form className="mt-8 grid gap-4 md:grid-cols-2">
            <label className="text-sm font-semibold text-slate-700">
              Name
              <input
                type="text"
                name="name"
                className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-3 text-slate-900 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
                placeholder="Your full name"
              />
            </label>
            <label className="text-sm font-semibold text-slate-700">
              Phone
              <input
                type="tel"
                name="phone"
                className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-3 text-slate-900 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
                placeholder="(972) 347-2040"
              />
            </label>
            <label className="text-sm font-semibold text-slate-700">
              Email
              <input
                type="email"
                name="email"
                className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-3 text-slate-900 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
                placeholder="you@email.com"
              />
            </label>
            <label className="text-sm font-semibold text-slate-700">
              Service Needed
              <input
                type="text"
                name="service"
                className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-3 text-slate-900 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
                placeholder="Driveway cleaning, house washing..."
              />
            </label>
            <label className="text-sm font-semibold text-slate-700 md:col-span-2">
              Property Address
              <input
                type="text"
                name="address"
                className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-3 text-slate-900 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
                placeholder="Street address, city, ZIP"
              />
            </label>
            <label className="text-sm font-semibold text-slate-700 md:col-span-2">
              Message
              <textarea
                name="message"
                rows={5}
                className="mt-2 w-full rounded-lg border border-slate-300 px-4 py-3 text-slate-900 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
                placeholder="Tell us what you want cleaned and your preferred timeline."
              />
            </label>
            <div className="md:col-span-2">
              <button
                type="submit"
                className="inline-flex rounded-xl bg-emerald-600 px-6 py-3 font-semibold text-white shadow-lg shadow-emerald-300/40 transition duration-300 hover:-translate-y-0.5 hover:bg-emerald-700"
              >
                Request a Free Quote
              </button>
            </div>
          </form>
        </section>

        <footer className="mt-16 rounded-2xl bg-slate-900 p-8 text-slate-200">
          <div className="grid gap-8 md:grid-cols-4">
            <div>
              <h2 className="text-xl font-bold text-white">{businessName}</h2>
              <p className="mt-2 text-sm text-slate-300">
                Premium exterior cleaning services for North Texas homes and
                businesses.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-white">Contact</h3>
              <p className="mt-2 text-sm">Phone: {businessPhoneDisplay}</p>
              <p className="text-sm">Email: hello@agreenexpectation.com</p>
            </div>
            <div>
              <h3 className="font-semibold text-white">Service Areas</h3>
              <p className="mt-2 text-sm">
                Prosper, Frisco, McKinney, Little Elm, The Colony, Plano, Allen
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-white">Quick Links</h3>
              <ul className="mt-2 space-y-1 text-sm">
                <li>
                  <a href="#quote-form" className="hover:text-white">
                    Request a Quote
                  </a>
                </li>
                <li>
                  <a href={callNowHref} className="hover:text-white">
                    Call Now
                  </a>
                </li>
                <li>
                  <a href="#services" className="hover:text-white">
                    Services
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <p className="mt-8 border-t border-slate-700 pt-4 text-xs text-slate-400">
            Copyright {new Date().getFullYear()} A Green Expectation. All rights
            reserved.
          </p>
        </footer>
      </main>

      <div className="fixed inset-x-0 bottom-0 z-50 border-t border-slate-200 bg-white/95 p-3 backdrop-blur md:hidden">
        <div className="mx-auto flex max-w-md gap-3">
          <a
            href={callNowHref}
            className="flex-1 rounded-lg border border-slate-300 px-4 py-3 text-center text-sm font-semibold text-slate-800"
          >
            Call Now
          </a>
          <a
            href="#quote-form"
            className="flex-1 rounded-lg bg-emerald-600 px-4 py-3 text-center text-sm font-semibold text-white"
          >
            Free Quote
          </a>
        </div>
      </div>
    </div>
  );
}
