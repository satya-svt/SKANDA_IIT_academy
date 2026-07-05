import { NavBar } from "@/components/NavBar";
import CampusLife from "@/components/scenes/CampusLife";

export default function EventsPage() {
  return (
    <main className="relative text-white bg-emerald-deep min-h-screen">
      <NavBar className="shadow-sm" />
      <div>
        <CampusLife />
      </div>
    </main>
  );
}
