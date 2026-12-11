import Hero from "@/components/Hero";
import InfoRow from "@/components/InfoRow";
import Manifesto from "@/components/Manifesto";
import ProductGrid from "@/components/ProductGrid";
import ProofStrip from "@/components/ProofStrip";
import Reviews from "@/components/Reviews";

export default function Home() {
  return (
    <>
      <Hero>
        <InfoRow />
      </Hero>
      <ProofStrip />
      <Manifesto />
      <ProductGrid />
      <Reviews />
    </>
  );
}
