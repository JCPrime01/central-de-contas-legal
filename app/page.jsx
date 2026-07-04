export default function HomePage() {
  return (
    <main className="max-w-4xl mx-auto py-12 px-6">
      <h1 className="text-3xl font-bold mb-6">JC PRIME AGENCIA</h1>
      <p className="mb-4">Páginas legais do aplicativo Central de Contas:</p>
      <ul className="list-disc pl-8 space-y-2">
        <li><a className="text-blue-600 underline" href="/privacy">Política de Privacidade</a></li>
        <li><a className="text-blue-600 underline" href="/terms">Termos de Serviço</a></li>
        <li><a className="text-blue-600 underline" href="/data-deletion">Exclusão de Dados</a></li>
      </ul>
    </main>
  );
}
