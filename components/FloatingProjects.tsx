"use client";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform, type MotionValue } from "framer-motion";

const cards = [
  { title: "GoVigi", tags: "Web · Mobile · Retail", img: "/projects/govigi.png", href: "/projects/govigi",
    pos: "left-0 top-0 z-10 w-[56%]", rotate: -3, bob: 9, depth: 16, delay: 0 },
  { title: "Property Rental Platform", tags: "React · Real-time", img: "/projects/rental.png", href: "/projects/property-rental-platform",
    pos: "right-0 top-[16%] z-20 w-[50%]", rotate: 2, bob: 12, depth: 24, delay: 0.8 },
  { title: "NexusGraph", tags: "Next.js · AI · pgvector", img: "/projects/nexusgraph.png", href: "/projects/nexusgraph",
    pos: "left-[4%] bottom-0 z-30 w-[52%]", rotate: -2, bob: 10, depth: 20, delay: 1.6 },
];

function Card({ c, mx, my, reduce }: { c: (typeof cards)[number]; mx: MotionValue<number>; my: MotionValue<number>; reduce: boolean | null }) {
  // cursor-follow offset: each card moves by a different amount for a depth effect
  const x = useTransform(mx, (v) => v * c.depth);
  const y = useTransform(my, (v) => v * c.depth);
  const rotateY = useTransform(mx, (v) => v * 8);
  const rotateX = useTransform(my, (v) => v * -8);
  return (
    <motion.div className={`absolute ${c.pos}`} style={reduce ? undefined : { x, y, rotateX, rotateY, transformPerspective: 900 }}>
      <motion.div
        initial={reduce ? false : { opacity: 0, y: 30 }}
        animate={reduce ? { opacity: 1 } : { opacity: 1, y: [0, -c.bob, 0] }}
        transition={reduce ? undefined : {
          opacity: { duration: 0.6, delay: c.delay * 0.3 },
          y: { duration: 5 + c.delay, repeat: Infinity, ease: "easeInOut", delay: c.delay },
        }}
        style={{ rotate: c.rotate }}
      >
        <a href={c.href} className="group block rounded-2xl border border-line bg-surface/80 p-3 shadow-2xl backdrop-blur-md transition duration-300 hover:scale-[1.04] hover:border-accent">
          <div className="flex items-start justify-between px-1">
            <div>
              <p className="font-display text-sm font-semibold sm:text-base">{c.title}</p>
              <p className="text-[11px] text-muted sm:text-xs">{c.tags}</p>
            </div>
            <span className="text-muted transition group-hover:text-accent">↗</span>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={c.img} alt={`${c.title} screenshot`} loading="lazy"
            className="mt-2 aspect-[16/9] w-full rounded-lg border border-line object-cover object-top" />
        </a>
      </motion.div>
    </motion.div>
  );
}

export default function FloatingProjects() {
  const reduce = useReducedMotion();
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const mx = useSpring(rawX, { stiffness: 90, damping: 18 });
  const my = useSpring(rawY, { stiffness: 90, damping: 18 });

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    rawX.set((e.clientX - r.left) / r.width - 0.5); // -0.5 … 0.5
    rawY.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onLeave = () => { rawX.set(0); rawY.set(0); };

  return (
    <div
      onMouseMove={reduce ? undefined : onMove}
      onMouseLeave={reduce ? undefined : onLeave}
      className="relative isolate z-0 mx-auto h-[26rem] w-full max-w-md sm:h-[28rem] lg:h-[30rem] lg:max-w-none"
      aria-label="Selected projects"
    >
      {cards.map((c) => (
        <Card key={c.title} c={c} mx={mx} my={my} reduce={reduce} />
      ))}
    </div>
  );
}