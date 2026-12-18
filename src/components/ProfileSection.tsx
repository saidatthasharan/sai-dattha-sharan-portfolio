import { SectionFrame } from "./SectionFrame";
import { EditorialReveal } from "./MotionPrimitives";

export function ProfileSection() {
  return (
    <SectionFrame
      id="about"
      index="01"
      label="About"
      title="Enterprise rigor, builder velocity."
      subtitle="5.5–6 years translating complex customer needs into shipped engineering changes, SaaS implementations, and AI-enabled products."
    >
      <EditorialReveal>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          <div className="space-y-4 text-[15px] leading-[1.78] text-ink-secondary">
            <p>
              My career started at the frontline of product support and backlog prioritization at{" "}
              <strong className="font-medium text-ink">Chrysalis / EZ Vidya</strong> on an LMS
              serving 500+ schools and 100,000+ students—before expanding into nearly five years of
              high-stakes automotive powertrain execution at{" "}
              <strong className="font-semibold text-ink">Bosch India</strong>.
            </p>
            <p>
              At Bosch, I progressed twice from Program Management Executive to Assistant Manager,
              stewarding three ₹100–500 Cr OEM accounts across fuel injection equipment, ECUs, and
              sensors—delivering 45+ Change Control Board engineering changes, €1.5M in realized
              savings, a CCB-approved common base-software platform proposal (~€10M projected
              lifetime savings), and a four-week zero-stoppage supplier insolvency recovery.
            </p>
          </div>

          <div className="space-y-4 text-[15px] leading-[1.78] text-ink-secondary">
            <p>
              After working inside enterprise AI loyalty SaaS at{" "}
              <strong className="font-medium text-ink">Loyalty Juggernaut (GRAVTY®)</strong>—testing
              enterprise API payloads and supporting client onboarding—I began independently
              defining and building the{" "}
              <strong className="font-semibold text-ink">MyMark</strong> and{" "}
              <strong className="font-semibold text-ink">Urbana</strong> product ecosystem.
            </p>
            <p>
              Whether managing OEM engineering governance or architecting AI products with Claude
              API, PostgreSQL, and Terraform, my approach stays constant: frame the business
              problem clearly, keep humans in control of consequential decisions, separate realized
              outcomes from projections, and ship software that holds up under scrutiny.
            </p>
          </div>
        </div>
      </EditorialReveal>
    </SectionFrame>
  );
}
