import { createFileRoute } from "@tanstack/react-router";
import { ServiceLandingPage } from "@/components/ServiceLandingPage";
import { getLanding, landingHead } from "@/data/serviceLandings";

const landing = getLanding("elaiochromatismoi-athina");

export const Route = createFileRoute("/elaiochromatismoi-athina")({
  head: () => landingHead(landing),
  component: ElaiochromatismoiAthina,
});

function ElaiochromatismoiAthina() {
  return <ServiceLandingPage landing={landing} />;
}
