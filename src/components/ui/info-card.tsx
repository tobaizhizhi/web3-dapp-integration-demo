type InfoCardProps = {
  label: string;
  value: string;
  mono?: boolean;
};

export function InfoCard({ label, value, mono = false }: InfoCardProps) {
  return (
    <div className="rounded-2xl border border-white/10 bg-zinc-950/60 p-5">
      <p className="text-xs uppercase tracking-[0.22em] text-zinc-500">{label}</p>
      <p
        className={`mt-3 text-lg text-zinc-50 ${
          mono ? "font-mono tracking-tight" : "font-medium"
        }`}
      >
        {value}
      </p>
    </div>
  );
}
