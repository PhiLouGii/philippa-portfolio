import { useState } from "react";
import Desktop from "./components/desktop/Desktop";
import ClassicView from "./components/classic/ClassicView";

export default function App() {
  const [view, setView] = useState<"desktop" | "classic">("desktop");

  return (
    <>
      {view === "desktop" ? (
        <Desktop />
      ) : (
        <ClassicView onOpenDesktop={() => setView("desktop")} />
      )}

      {view === "desktop" && (
        <button
          className="classic-view-switch"
          type="button"
          onClick={() => setView("classic")}
        >
          CLASSIC VIEW ↗
        </button>
      )}
    </>
  );
}