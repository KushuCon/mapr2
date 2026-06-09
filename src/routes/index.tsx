import { createFileRoute } from "@tanstack/react-router";
import { Landing } from "@/components/landing/Landing";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "EchoMap — A digital time capsule for the places that made you." },
      {
        name: "description",
        content:
          "Anchor your most vital memories to the earth's surface and watch them twinkle across the map of time. Some places hold more than coordinates.",
      },
    ],
  }),
});

function Index() {
  return <Landing />;
}
