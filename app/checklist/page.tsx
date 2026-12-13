import type { Metadata } from "next";
import Checklist from "@/components/Checklist";

export const metadata: Metadata = { title: "Checklist | IFRS 18 Ready" };

export default function ChecklistPage() {
  return (
    <>
      <h1>Transition checklist</h1>
      <p className="lead">
        Tick each task as your team finishes it. Your ticks are saved only in this browser on this
        device. They are not sent anywhere.
      </p>
      <Checklist />
    </>
  );
}
