import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { api } from "@/lib/api";
import { Loader2, MapPin } from "lucide-react";

export const Route = createFileRoute("/shared/$token")({
  component: SharedMemory,
});

function SharedMemory() {
  const { token } = Route.useParams();
  const [memory, setMemory] = useState<any>(null);
  const [error, setError]   = useState("");

  useEffect(() => {
    api.get(`/shared/${token}`)
      .then((r) => setMemory(r.data))
      .catch(() => setError("This memory doesn't exist or sharing was disabled."));
  }, [token]);

  if (error) return (
    <div style={{ background: "#0f0c1e", minHeight: "100vh" }}
      className="flex items-center justify-center px-4">
      <div className="text-center">
        <div className="text-4xl mb-4">✗</div>
        <p className="text-white/50 text-sm">{error}</p>
      </div>
    </div>
  );

  if (!memory) return (
    <div style={{ background: "#0f0c1e", minHeight: "100vh" }}
      className="flex items-center justify-center">
      <Loader2 className="size-6 animate-spin text-white/40" />
    </div>
  );

  return (
    <div style={{ background: "#0f0c1e", minHeight: "100vh" }}
      className="flex items-center justify-center px-4 py-12">
      <div className="max-w-sm w-full glass-strong rounded-3xl overflow-hidden shadow-[0_40px_100px_-20px_rgba(0,0,0,0.8)]">
        {memory.imageUrl && (
          <img src={memory.imageUrl} alt="" className="w-full h-64 object-cover" />
        )}
        <div className="p-6">
          <div className="font-mono-eco text-[9px] tracking-[0.35em] uppercase text-yellow-500 mb-2">
            {memory.date}
          </div>
          <h2 className="font-display italic text-3xl text-white mb-3">{memory.title}</h2>
          <div className="flex items-center gap-2 mb-4">
            <MapPin className="size-3 text-yellow-500" />
            <span className="text-white/50 text-xs">{memory.place}</span>
          </div>
          {memory.body && (
            <p className="text-white/60 text-sm leading-relaxed">{memory.body}</p>
          )}
          <div className="mt-6 pt-4 border-t border-white/10 text-center">
            <span className="font-mono-eco text-[9px] tracking-[0.3em] uppercase text-white/25">
              Shared via EchoMap
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}