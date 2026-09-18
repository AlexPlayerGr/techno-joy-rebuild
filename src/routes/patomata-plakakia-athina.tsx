import { createFileRoute } from "@tanstack/react-router";
import { ServiceLandingPage } from "@/components/ServiceLandingPage";
import { getLanding, landingHead } from "@/data/serviceLandings";

const landing = getLanding("patomata-plakakia-athina");

export const Route = createFileRoute("/patomata-plakakia-athina")({
  head: () => landingHead(landing),
  component: PatomataPlakakiaAthina,
});

function PatomataPlakakiaAthina() {
  return <ServiceLandingPage landing={landing} />;
}
