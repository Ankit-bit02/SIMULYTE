import { ResultViewer } from "@/components/ResultViewer";

export default function Home() {
  return (
    <main className="band bg-night text-night-ink">
      <div className="wrap grid gap-4 md:grid-cols-2">
        <ResultViewer
          className="h-[460px] rounded-2xl md:col-span-2"
          label="Displacement of the frame, drag to rotate"
          scene={{ kind: "building", mode: "disp", deform: 0.35 }}
          pitch={0.12} distance={2.55} fov={22} autoRotate interactive
        />
        <ResultViewer className="h-80 rounded-2xl" label="Combined stress" scene={{ kind: "building", mode: "stress", deform: 0.8 }} />
        <ResultViewer className="h-80 rounded-2xl" label="Plate von Mises stress" scene={{ kind: "plate", field: "stress" }} />
        <ResultViewer className="h-80 rounded-2xl" label="Mesh with nodes and supports"
          scene={{ kind: "building", mode: "mesh", nodes: true, supports: true }} legend={false} />
        <ResultViewer className="h-80 rounded-2xl" label="Two column sizes compared" scene={{ kind: "compare" }} />
      </div>
    </main>
  );
}