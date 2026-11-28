import { Dancing_Script, Inter } from "next/font/google";
import "./globals.css";

// next/font baixa as fontes no build e serve do próprio site:
// a página não espera o Google Fonts e o texto não "pula" ao carregar.
const inter = Inter({
  variable: "--fonte-corpo",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const dancingScript = Dancing_Script({
  variable: "--fonte-titulo",
  subsets: ["latin"],
  weight: "700",
});

export const metadata = {
  title: "Gostinho de Amor · Confeitaria artesanal",
  description:
    "Bolos, docinhos e sobremesas feitos à mão, por encomenda, em Santo Antônio do Descoberto · GO.",
};

export const viewport = {
  themeColor: "#FCFCF0",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR" className={`${inter.variable} ${dancingScript.variable}`}>
      {/* suppressHydrationWarning: extensões do navegador às vezes colocam
          atributos no <body> antes do React carregar (ex.: inmaintabuse="1").
          Isso ignora só a diferença de atributos desta tag, não do site todo. */}
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
