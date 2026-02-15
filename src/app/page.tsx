import Background from "@/components/Background";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Problem from "@/components/Problem";
import Solution from "@/components/Solution";
import Niches from "@/components/Niches";
import Demo from "@/components/Demo";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-dark">
      {/* Componentes fijos y de fondo */}
      <Background />
      <Navbar />
      
      {/* Añadimos pt-20 para que el contenido no empiece debajo del Navbar.
          He eliminado los <Reveal> externos porque Problem, Solution, Niches 
          y Demo ya incluyen internamente su propia lógica de Reveal. 
          Poner doble Reveal es lo que suele causar el error.
      */}
      <div className="pt-20">
        {/* 1. IMPACTO */}
        <Hero />
        
        <div className="space-y-10 pb-20">
          {/* 2. EMPATÍA */}
          <Problem />

          {/* 3. AUTORIDAD */}
          <Solution />

          {/* 4. SEGMENTACIÓN */}
          <Niches />

          {/* 5. PRUEBA */}
          <Demo />

          {/* 6. CIERRE */}
          <CTA />
        </div>
      </div>

      <Footer />
    </main>
  );
}