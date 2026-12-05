export default function Logo({ className = "" }: { className?: string }) {
  return (
    <img
      src="/images/logo.jpg"
      alt="KROSSFORD - Needle Stitching Logo Since 2025"
      className={`object-contain shrink-0 ${className}`}
      style={{ maxWidth: "100%", maxHeight: "100%" }}
    />
  );
}