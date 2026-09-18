import { createFileRoute } from "@tanstack/react-router";
import { ServiceLandingPage } from "@/components/ServiceLandingPage";
import { getLanding, landingHead } from "@/data/serviceLandings";

const landing = getLanding("ydravlikos-athina");

export const Route = createFileRoute("/ydravlikos-athina")({
  head: () => landingHead(landing),
  component: YdravlikosAthina,
});

function YdravlikosAthina() {
  return <ServiceLandingPage landing={landing} />;
}
