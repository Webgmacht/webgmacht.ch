export function SiteBackground() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-bg">
      <div className="orb-a absolute -top-[20vh] left-[10vw] h-[60vh] w-[60vh] rounded-full bg-[var(--orb-a)] blur-[120px]" />
      <div className="orb-b absolute top-[30vh] -right-[10vw] h-[55vh] w-[55vh] rounded-full bg-[var(--orb-b)] blur-[120px]" />
      <div className="orb-c absolute -bottom-[25vh] left-[30vw] h-[60vh] w-[60vh] rounded-full bg-[var(--orb-c)] blur-[130px]" />
    </div>
  );
}
