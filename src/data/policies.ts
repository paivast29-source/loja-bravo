/* Textos legais. São MODELOS: peça revisão jurídica antes de publicar a loja.
   Razão social, CNPJ e contato vêm de src/data/products.ts. */
import { loja } from "./products";

export type Politica = {
  titulo: string;
  resumo: string;
  secoes: { titulo: string; texto: string[] }[];
};

export const atualizadoEm = "28 de dezembro de 2026";

/** Sem os dados da empresa, identifica a loja pela marca e pela proprietária. */
export const temDadosDaEmpresa = Boolean(loja.razaoSocial && loja.cnpj && loja.endereco);
const responsavel = temDadosDaEmpresa
  ? `${loja.razaoSocial}, CNPJ ${loja.cnpj}, com endereço em ${loja.endereco}`
  : `${loja.nome}, de ${loja.proprietaria}`;

const contato = `Fale conosco pelo WhatsApp ${loja.whatsappVisivel} ou pelo e-mail ${loja.email}.`;

export const privacidade: Politica = {
  titulo: "Política de Privacidade",
  resumo: "Quais dados usamos, por quê, e como você exerce seus direitos pela LGPD (Lei nº 13.709/2018).",
  secoes: [
    { titulo: "Quem é responsável pelos dados", texto: [`${responsavel}, é a controladora dos dados tratados neste site.`, contato] },
    {
      titulo: "Dados que tratamos",
      texto: [
        "Este site não tem cadastro, login nem pagamento. A sacola e suas preferências de cookies ficam guardadas apenas no seu navegador.",
        "Quando você finaliza um pedido ou usa a página de contato, o site prepara uma mensagem e abre o WhatsApp. Só recebemos os dados se você enviar essa mensagem: seu número, seu nome de perfil e o que estiver escrito nela.",
        "O serviço de hospedagem pode registrar dados técnicos de acesso, como endereço IP, data e hora, para manter o site seguro e disponível.",
      ],
    },
    {
      titulo: "Para que usamos",
      texto: [
        "Usamos os dados para responder você, combinar o pedido, fazer a entrega e cumprir obrigações legais. As bases legais são a execução de contrato, o cumprimento de obrigação legal, o legítimo interesse na segurança do site e, para cookies opcionais, o seu consentimento.",
      ],
    },
    { titulo: "Compartilhamento", texto: ["Não vendemos dados pessoais. Podemos compartilhar o necessário com transportadoras, prestadores que mantêm o site no ar e autoridades, quando a lei exigir. As conversas pelo WhatsApp também seguem a política de privacidade desse serviço."] },
    { titulo: "Por quanto tempo guardamos", texto: ["Guardamos os dados do pedido pelo tempo necessário para o atendimento e pelos prazos legais. Depois disso, eles são eliminados ou anonimizados."] },
    {
      titulo: "Seus direitos",
      texto: [
        "Você pode pedir confirmação do tratamento, acesso, correção, anonimização, portabilidade ou eliminação dos seus dados, saber com quem foram compartilhados e retirar o consentimento.",
        `${contato} Você também pode apresentar reclamação à Autoridade Nacional de Proteção de Dados (ANPD).`,
      ],
    },
  ],
};

export const cookies: Politica = {
  titulo: "Política de Cookies",
  resumo: "O que fica guardado no seu navegador e como mudar sua escolha.",
  secoes: [
    { titulo: "O que são", texto: ["Cookies e o armazenamento local são formas de o site guardar pequenas informações no seu navegador."] },
    {
      titulo: "Essenciais",
      texto: [
        "Sempre ativos, porque o site depende deles. Usamos dois registros no armazenamento local: “bravo-sacola”, com os itens da sua sacola, e “bravo-cookies”, com a sua escolha de privacidade. Eles permanecem até você limpar os dados do navegador.",
      ],
    },
    { titulo: "Análise", texto: ["Serviriam para entender quais páginas são mais visitadas. Hoje não há nenhuma ferramenta de análise instalada. Se isso mudar, ela só será ativada com a sua permissão."] },
    { titulo: "Marketing", texto: ["Serviriam para mostrar anúncios relacionados ao seu interesse. Hoje não há nenhuma ferramenta de marketing instalada. Se isso mudar, ela só será ativada com a sua permissão."] },
    { titulo: "Como mudar sua escolha", texto: ["Abra “Preferências de cookies” no rodapé de qualquer página. Você também pode apagar os dados do site nas configurações do navegador; nesse caso, a sacola será esvaziada."] },
  ],
};

export const termos: Politica = {
  titulo: "Termos de Uso",
  resumo: "As condições para navegar e fazer pedidos na BRAVO.",
  secoes: [
    { titulo: "Sobre o site", texto: [`Este site é mantido por ${responsavel}. Ele apresenta nossos produtos e ajuda você a montar um pedido.`] },
    { titulo: "Como funciona o pedido", texto: ["O site não processa pagamentos. Ao finalizar, você envia um resumo da sacola pelo WhatsApp. A compra só é concluída depois que confirmarmos disponibilidade, frete, prazo e forma de pagamento."] },
    { titulo: "Preços e imagens", texto: ["Os preços estão em reais e não incluem frete. As cores podem variar um pouco conforme a tela. A oferta segue o Código de Defesa do Consumidor."] },
    { titulo: "Uso do conteúdo", texto: ["A marca, os textos e as imagens não podem ser copiados para uso comercial sem autorização dos respectivos titulares."] },
    { titulo: "Lei aplicável", texto: ["Estes termos seguem a lei brasileira. O consumidor pode acionar o foro do seu domicílio."] },
  ],
};

export const trocas: Politica = {
  titulo: "Trocas e Devoluções",
  resumo: "Prazos e passos para trocar ou devolver uma peça.",
  secoes: [
    { titulo: "Desistência em até 7 dias", texto: ["Em compras feitas fora de loja física, você pode desistir em até 7 dias corridos após o recebimento, sem precisar justificar, conforme o art. 49 do Código de Defesa do Consumidor. Devolvemos o valor pago, incluindo o frete, sem custo para você."] },
    { titulo: "Peça com defeito", texto: ["Avise assim que perceber o problema. Para roupas, calçados e acessórios, a garantia legal contra defeitos aparentes é de 90 dias a partir do recebimento. Em defeitos ocultos, o prazo conta de quando o problema aparece."] },
    { titulo: "Troca de tamanho ou cor", texto: ["Dentro dos mesmos 7 dias, você pode pedir a troca por outro tamanho ou cor, conforme a disponibilidade."] },
    { titulo: "Como pedir", texto: [`Envie uma mensagem com o nome da peça, a data do recebimento e, em caso de defeito, fotos. ${contato}`, "Mande a peça sem sinais de uso, com etiqueta e, se possível, na embalagem original."] },
  ],
};
