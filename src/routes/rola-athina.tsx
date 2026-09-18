import { createFileRoute } from "@tanstack/react-router";
import { ServiceLandingPage } from "@/components/ServiceLandingPage";
import { getLanding, landingHead } from "@/data/serviceLandings";

const landing = getLanding("rola-athina");

export const Route = createFileRoute("/rola-athina")({
  head: () => landingHead(landing),
  component: RolaAthina,
});

function RolaAthina() {
  return <ServiceLandingPage landing={landing} />;
}
