import { createFileRoute } from "@tanstack/react-router";
import { ServiceLandingPage } from "@/components/ServiceLandingPage";
import { getLanding, landingHead } from "@/data/serviceLandings";

const landing = getLanding("monoseis-athina");

export const Route = createFileRoute("/monoseis-athina")({
  head: () => landingHead(landing),
  component: MonoseisAthina,
});

function MonoseisAthina() {
  return <ServiceLandingPage landing={landing} />;
}
