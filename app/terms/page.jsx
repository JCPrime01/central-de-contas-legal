export const metadata = {
  title: "Termos de Serviço | JC PRIME AGENCIA",
};

export default function TermsPage() {
  return (
    <main className="max-w-4xl mx-auto py-12 px-6">
      <h1 className="text-4xl font-bold mb-8">
        Termos de Serviço
      </h1>
      <p className="mb-6">
        Última atualização: 04 de julho de 2026
      </p>
      <p className="mb-6">
        Estes Termos de Serviço regulam o uso da plataforma de monitoramento
        operada pela JC PRIME AGENCIA ("nós", "agência").
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-4">
        Objeto
      </h2>
      <p className="mb-6">
        Nossa plataforma é uma ferramenta de uso interno destinada ao
        monitoramento, em modo somente leitura, de contas de anúncios,
        páginas e Business Managers de clientes da agência, através da
        integração com as APIs oficiais da Meta (Facebook/Instagram).
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-4">
        Escopo de acesso
      </h2>
      <p className="mb-6">
        A plataforma acessa exclusivamente dados de contas comerciais que
        tenham sido explicitamente compartilhadas com a nossa agência pelos
        respectivos clientes, com a finalidade de gerar relatórios e
        métricas de desempenho de campanhas publicitárias.
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-4">
        Uso permitido
      </h2>
      <p className="mb-6">
        O acesso à plataforma é restrito à equipe da JC PRIME AGENCIA e
        destina-se unicamente a fins de acompanhamento e relatório de
        performance publicitária dos clientes da agência.
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-4">
        Responsabilidades
      </h2>
      <ul className="list-disc pl-8 space-y-2 mb-6">
        <li>
          A agência se compromete a utilizar os dados acessados apenas para
          os fins descritos nestes Termos e na Política de Privacidade.
        </li>
        <li>
          O cliente é responsável por conceder e revogar, quando desejar, os
          acessos compartilhados via Business Manager da Meta.
        </li>
      </ul>

      <h2 className="text-2xl font-semibold mt-8 mb-4">
        Limitação de responsabilidade
      </h2>
      <p className="mb-6">
        A JC PRIME AGENCIA não se responsabiliza por instabilidades,
        alterações ou interrupções nas APIs da Meta que possam afetar o
        funcionamento da plataforma.
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-4">
        Alterações nos Termos
      </h2>
      <p className="mb-6">
        Estes Termos podem ser atualizados periodicamente. A versão vigente
        estará sempre disponível nesta página.
      </p>

      <h2 className="text-2xl font-semibold mt-8 mb-4">
        Contato
      </h2>
      <p>Dúvidas sobre estes Termos podem ser enviadas para:</p>
      <p className="font-semibold mt-2">
        contato@seudominio.com
      </p>
    </main>
  );
}
