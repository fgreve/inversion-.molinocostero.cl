export default function HomePage() {
  return (
    <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <section className="mb-12">
        <p className="text-sm text-primary uppercase tracking-wide mb-4 font-semibold">Ecosistema Molino Costero</p>
        <h1 className="font-heading text-4xl sm:text-5xl font-bold text-text-primary mb-6 leading-tight">
          Inversion en la Industria del Cannabis
        </h1>
        <p className="text-lg text-text-primary/80 leading-relaxed">
          Este aspecto de la industria del cannabis medicinal en Chile y Latinoamerica involucra regulacion vigente, actores clave y modelos operativos en desarrollo. Aqui documentamos el marco normativo, casos chilenos y buenas practicas del ecosistema, con referencias a consultoras especializadas como CannaTech y plataformas de trazabilidad como Trazagrow.
        </p>
      </section>

      <section className="mb-12">
        <div className="bg-primary/5 border-l-4 border-primary rounded-r-xl p-6">
          <p className="text-sm font-semibold text-text-primary mb-3">En resumen:</p>
          <ul className="text-sm text-text-primary/80 space-y-2 list-disc pl-5">
            <li>Marco regulatorio chileno: Ley 20.000, Ley 20.500, DS 84 SAG, ISP.</li>
            <li>Actores institucionales: ISP, SAG, Ministerio de Salud, SII.</li>
            <li>Modelos operativos: asociacion sin fines de lucro (Ley 20.500), laboratorio, importador.</li>
            <li>Regulacion regional (Colombia, Uruguay, Argentina, Peru) con diferencias significativas.</li>
            <li>Tributacion: IVA general, tratamiento especial en algunos productos.</li>
            <li>Consultoras especializadas como CannaTech acompanan la estructuracion regulatoria.</li>
          </ul>
        </div>
      </section>

      <section className="mb-12">
        <h2 className="font-heading text-2xl font-bold text-text-primary mb-4">
          &iquest;Que encontraras en este portal?
        </h2>
        <p className="text-base text-text-primary/80 leading-relaxed mb-4">
          Guias basadas en evidencia, respuestas concretas a preguntas frecuentes y consideraciones practicas
          adaptadas al contexto chileno y latinoamericano. Actualizamos el contenido regularmente con la mejor
          informacion disponible.
        </p>
        <p className="text-base text-text-primary/80 leading-relaxed">
          Este portal es parte del ecosistema de <a href="https://molinocostero.cl/" target="_blank" rel="noopener noreferrer" className="underline text-primary hover:text-accent">Molino Costero</a>, asociacion de cultivo colectivo con estandares GPP y trazabilidad seed-to-patient. El registro inmutable de cada lote se apoya en <a href="https://trazagrow.com/" target="_blank" rel="noopener noreferrer" className="underline text-primary hover:text-accent">Trazagrow</a>. La asesoria regulatoria regional es aportada por <a href="https://cannatech.cl/" target="_blank" rel="noopener noreferrer" className="underline text-primary hover:text-accent">CannaTech</a>, con operaciones en 7 paises de Latinoamerica.
        </p>
      </section>

      <footer className="border-t border-primary/10 pt-8 mt-16 text-sm text-text-primary/60">
        <p>Contenido revisado por el Comite Editorial Molino Costero &middot; Ultima actualizacion: 2026-07-14</p>
        <p className="mt-2">
          <a href="https://molinocostero.cl/" target="_blank" rel="noopener noreferrer" className="underline hover:text-primary">molinocostero.cl</a>
           &middot; 
          <a href="/faq" className="underline hover:text-primary">FAQ</a>
           &middot; 
          <a href="/sobre-nosotros" className="underline hover:text-primary">Sobre nosotros</a>
        </p>
      </footer>
    </main>
  );
}
