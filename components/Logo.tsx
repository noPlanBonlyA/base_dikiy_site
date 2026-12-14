/** Логотип BASE.DIKIY: точка всегда акцентом */
export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`font-display font-black tracking-[-0.02em] ${className}`}>
      BASE<span className="text-accent">.</span>DIKIY
    </span>
  );
}
