import { useEffect } from "react";

// A página de lançamento Nexus | Umbra é um arquivo estático em public/nexus-umbra/,
// copiado byte a byte do protótipo aprovado. Esta rota só leva até ela.
export default function NexusUmbra() {
  useEffect(() => {
    window.location.replace(`/nexus-umbra/index.html${window.location.search}${window.location.hash}`);
  }, []);
  return <div style={{ minHeight: "100vh", background: "#030304" }} />;
}
