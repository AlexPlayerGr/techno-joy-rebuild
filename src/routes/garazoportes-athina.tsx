import { createFileRoute } from "@tanstack/react-router";
import { ServiceLandingPage } from "@/components/ServiceLandingPage";
import { getLanding, landingHead } from "@/data/serviceLandings";

const landing = getLanding("garazoportes-athina");

export const Route = createFileRoute("/garazoportes-athina")({
  head: () => landingHead(landing),
  component: GarazoportesAthina,
});

function GarazoportesAthina() {
  return <ServiceLandingPage landing={landing} />;
}
