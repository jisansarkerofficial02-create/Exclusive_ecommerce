import Image from "next/image";
import Link from "next/link";

// Heading font (Inter). Falls back to sans-serif if --font-inter is not set up.
const headingFont = { fontFamily: "var(--font-inter), Inter, sans-serif" };

// Leave empty ("") to keep the slot blank.
// Later set it like: "/assets/music-speaker.png"  (recommended size: ~568 x 420, transparent PNG)
const speakerImage = "/images/music.png";

const countdown = [
  { value: "23", label: "Hours" },
  { value: "05", label: "Days" },
  { value: "59", label: "Minutes" },
  { value: "35", label: "Seconds" },
];

export default function Music() {
  return (
    <section className="mx-auto w-full max-w-[1170px] px-4">
      <div className="py-[70px]">
        <div className="relative flex flex-col overflow-hidden bg-black lg:h-[500px] lg:flex-row lg:items-center">
          {/* text content */}
          <div className="relative z-10 flex flex-col px-6 pt-12 sm:px-14 lg:py-0 lg:pt-0">
            <span className="text-base font-semibold leading-6 text-[#00FF66]">
              Categories
            </span>

            <h2
              style={headingFont}
              className="mt-8 max-w-[443px] text-[36px] font-semibold leading-[48px] tracking-[0.04em] text-white sm:text-5xl sm:leading-[60px]"
            >
              Enhance Your Music Experience
            </h2>

            {/* countdown circles */}
            <div className="mt-8 flex flex-wrap items-center gap-6">
              {countdown.map((item) => (
                <div
                  key={item.label}
                  className="flex h-[62px] w-[62px] flex-col items-center justify-center rounded-full bg-white text-black"
                >
                  <span className="text-base font-semibold leading-5">
                    {item.value}
                  </span>
                  <span className="text-[11px] leading-[16px]">{item.label}</span>
                </div>
              ))}
            </div>

            <Link
              href="/products"
              className="mt-10 flex h-14 w-[171px] items-center justify-center rounded bg-[#00FF66] text-base font-medium text-white"
            >
              Buy Now!
            </Link>
          </div>

          {/* image slot (empty until you add an image path) */}
          <div className="relative mt-10 h-[260px] w-full sm:h-[340px] lg:absolute lg:right-6 lg:top-1/2 lg:mt-0 lg:h-[420px] lg:w-[568px] lg:-translate-y-1/2">
            {/* soft glow behind the speaker */}
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.30)_0%,rgba(0,0,0,0)_65%)]" />
            {speakerImage && (
              <Image
                src={speakerImage}
                alt="Music speaker"
                fill
                sizes="(min-width: 1024px) 568px, 100vw"
                className="object-contain"
              />
            )}
          </div>
        </div>
      </div>
    </section>
  );
}