import { createFileRoute } from "@tanstack/react-router";
import { ServiceLandingPage } from "@/components/ServiceLandingPage";
import { getLanding, landingHead } from "@/data/serviceLandings";

const landing = getLanding("aloyminokataskeves-athina");

export const Route = createFileRoute("/aloyminokataskeves-athina")({
  head: () => landingHead(landing),
  component: AloyminokataskevesAthina,
});

function AloyminokataskevesAthina() {
  return <ServiceLandingPage landing={landing} />;
}
