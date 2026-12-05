const tech = ["Next.js","React","TypeScript","Node.js","PostgreSQL","MongoDB","Redis","Prisma","Tailwind","Socket.IO","Docker"];
export default function Marquee() {
  return (
    <div className="overflow-hidden border-y border-line bg-surface py-4" aria-hidden="true">
      <div className="marquee-track flex w-max gap-11 whitespace-nowrap font-mono text-sm text-muted">
        {[...tech, ...tech].map((t, i) => <span key={i}>{t}</span>)}
      </div>
    </div>
  );
}
