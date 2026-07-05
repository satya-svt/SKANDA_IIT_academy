import { NavBar } from "@/components/NavBar";
import AboutUsScene from "@/components/scenes/AboutUsScene";

export default function AboutUsPage() {
  return (
    <main className="relative text-gray-900 min-h-screen" style={{ backgroundColor: '#F7F2EB' }}>
      <NavBar className="shadow-sm" />
      <div className="pt-10 pb-20">
        <AboutUsScene />
      </div>
    </main>
  );
}
