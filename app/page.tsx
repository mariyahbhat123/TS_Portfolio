import Image from "next/image";
import PortfolioDisplay from "./PortfolioDisplay/page";

export default function Home() {
  return (
    <div className="  bg-zinc-50 font-sans dark:bg-black">
      <main>
        <PortfolioDisplay />
      </main>
    </div>
  );
}
