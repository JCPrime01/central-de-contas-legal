export const metadata = {
  title: "Exclusão de Dados | JC PRIME AGENCIA",
};

export default function DataDeletionPage() {
  return (
    <main className="max-w-4xl mx-auto py-12 px-6">
      <h1 className="text-4xl font-bold mb-8">
        Instruções de Exclusão de Dados
      </h1>
      <p className="mb-6">
        Última atualização: 04 de julho de 2026
      </p>
      <p className="mb-6">
        A JC PRIME AGENCIA permite que clientes e usuários solicitem a
        exclusão dos dados acessados através da integração com as APIs da
        Meta.
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-4">
        Como solicitar a exclusão dos seus dados
      </h2>
      <p className="mb-4">
        Para solicitar a exclusão de todos os dados coletados pela nossa
        plataforma, siga um dos passos abaixo:
      </p>
      <ol className="list-decimal pl-8 space-y-3 mb-6">
        <li>
          <span className="font-semibold">
            Revogar o acesso diretamente na Meta:
          </span>{" "}
          acesse as Configurações do Business Manager → Integrações →
          Aplicativos, localize nosso aplicativo e remova o acesso à sua
          conta de anúncios ou página.
        </li>
        <li>
          <span className="font-semibold">Solicitar exclusão manual:</span>{" "}
          envie um e-mail para{" "}
          <span className="font-semibold">contato@seudominio.com</span> com
          o assunto "Exclusão de Dados", informando o nome da
          conta/empresa. Processaremos a exclusão em até 15 dias úteis.
        </li>
      </ol>

      <h2 className="text-2xl font-semibold mt-8 mb-4">
        O que é excluído
      </h2>
      <p className="mb-6">
        Ao processarmos a solicitação, removemos de nossos sistemas todos os
        relatórios, métricas e dados armazenados relacionados à conta do
        solicitante, exceto quando a retenção for exigida por obrigação
        legal.
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-4">
        Confirmação
      </h2>
      <p className="mb-6">
        Após a exclusão, enviaremos uma confirmação por e-mail ao
        solicitante.
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-4">
        Contato
      </h2>
      <p>Dúvidas sobre este processo podem ser enviadas para:</p>
      <p className="font-semibold mt-2">
        contato@seudominio.com
      </p>
    </main>
  );
}
