import { useEffect } from "react";

// Páginas de lançamento prontas são arquivos estáticos em public/<slug>/.
// Esta rota só leva até elas. Slug novo também entra em globIgnores e
// navigateFallbackDenylist no vite.config.ts, para não ficar preso no cache do app.
export default function LancamentoEstatico({ slug }: { slug: string }) {
  useEffect(() => {
    window.location.replace(`/${slug}/index.html${window.location.search}${window.location.hash}`);
  }, [slug]);
  return <div style={{ minHeight: "100vh", background: "#030304" }} />;
}
