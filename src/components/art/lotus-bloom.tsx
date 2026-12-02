import { Art } from "@/components/ui";

/** Lotus seen from above. Each ring is its own layer, so blooming only moves GPU textures. */
export function LotusBloom({ label }: { label: string }) {
  return (
    <div className="lotus">
      <Art name="lotus-ring-a" className="lb-ring" eager w={560} h={560} />
      <Art name="lotus-ring-b" className="lb-ring" eager w={560} h={560} />
      <Art name="lotus-ring-c" className="lb-ring" eager w={560} h={560} />
      <div className="lb-core">
        <span>{label}</span>
      </div>
    </div>
  );
}
