import Image from "next/image";
import PortfolioDisplay from "./PortfolioDisplay/page";

export default function Home() {
  return (
    <div className=" font-sans bg-black">
      <main>
        <PortfolioDisplay />
      </main>
    </div>
  );
}
