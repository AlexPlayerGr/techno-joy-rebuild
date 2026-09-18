import { createFileRoute } from "@tanstack/react-router";
import { ServiceLandingPage } from "@/components/ServiceLandingPage";
import { getLanding, landingHead } from "@/data/serviceLandings";

const landing = getLanding("thermoprosopsi-athina");

export const Route = createFileRoute("/thermoprosopsi-athina")({
  head: () => landingHead(landing),
  component: ThermoprosopsiAthina,
});

function ThermoprosopsiAthina() {
  return <ServiceLandingPage landing={landing} />;
}
