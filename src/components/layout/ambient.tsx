export function Ambient() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="ambient top-[-80px] left-[8%] h-[320px] w-[480px] bg-brand-teal" />
      <div className="ambient right-[-40px] bottom-[8%] h-[280px] w-[400px] bg-brand-blue" />
    </div>
  );
}
