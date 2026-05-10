type AdSlotProps = {
  label: string;
  slot?: string;
  className?: string;
};

export function AdSlot({ label, slot, className = "" }: AdSlotProps) {
  const client = process.env.NEXT_PUBLIC_ADSENSE_CLIENT;

  if (client && slot) {
    return (
      <aside className={`ad-slot ${className}`} aria-label={`${label} advertising`}>
        <ins
          className="adsbygoogle"
          style={{ display: "block" }}
          data-ad-client={client}
          data-ad-slot={slot}
          data-ad-format="auto"
          data-full-width-responsive="true"
        />
      </aside>
    );
  }

  if (process.env.NODE_ENV === "production") {
    return null;
  }

  return (
    <aside className={`ad-slot ${className}`} aria-label={`${label} advertising`}>
      <div>
        {label} preview
        <small>Hidden in production until AdSense is configured</small>
      </div>
    </aside>
  );
}
