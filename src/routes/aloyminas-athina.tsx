import { createFileRoute } from "@tanstack/react-router";
import { ServiceLandingPage } from "@/components/ServiceLandingPage";
import { getLanding, landingHead } from "@/data/serviceLandings";

const landing = getLanding("aloyminas-athina");

export const Route = createFileRoute("/aloyminas-athina")({
  head: () => landingHead(landing),
  component: AloyminasAthina,
});

function AloyminasAthina() {
  return <ServiceLandingPage landing={landing} />;
}
