import { SITE } from "@/lib/constants";

export function MapEmbed() {
  return (
    <div className="overflow-hidden rounded-2xl border border-border-subtle">
      <iframe
        src={SITE.mapsEmbedSrc}
        width="100%"
        height="400"
        style={{ border: 0 }}
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        title={`${SITE.name} — ${SITE.address}`}
      />
    </div>
  );
}
