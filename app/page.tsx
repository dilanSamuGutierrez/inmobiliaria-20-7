import HeroObturador from "@/components/HeroObturador";
import MapaBarrios from "@/components/MapaBarrios";
import CaidaPrecio from "@/components/CaidaPrecio";
import Proceso from "@/components/Proceso";
import Propiedades from "@/components/Propiedades";
import Valoracion from "@/components/Valoracion";
import Voces from "@/components/Voces";
import Espera from "@/components/Espera";
import Pliego from "@/components/Pliego";
import CierreBento from "@/components/CierreBento";

export default function Page() {
  return (
    <main className="relative">
      <HeroObturador />
      <MapaBarrios />
      <CaidaPrecio />
      <Proceso />
      <Propiedades />
      <Valoracion />
      <Voces />
      <Espera />
      <Pliego />
      <CierreBento />
    </main>
  );
}
