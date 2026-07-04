import "./globals.css";

export const metadata = {
  title: "JC PRIME AGENCIA",
  description: "Páginas legais — Central de Contas",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
