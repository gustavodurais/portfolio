/* Notas da demonstração. "curta" aparece na sticky note; "integra" é o texto original
   da nota no fluxo de NPS, com os identificadores da empresa removidos. */
window.NOTAS = [
  { no: "Formulário", icone: "entrada", curta: "Alguém cola o link da planilha e a data do evento. Não precisa abrir o n8n.",
    integra: `Porta de entrada do fluxo. Abre um formulário manual para o responsável preencher quando quiser gerar o relatório de NPS de um evento. Pede três coisas:

Link da aba da planilha (o endereço completo do navegador quando a aba está aberta — o fluxo extrai o ID da planilha e o ID da aba do link, o que elimina erro de digitação com acento, espaço e maiúscula).

Data do evento (data em que aconteceu).

Nome do evento (opcional — se não preencher, o fluxo usa o nome da aba).` },
  { no: "Configuração", icone: "codigo", curta: "Tudo que pode mudar fica aqui: destino, modelo de IA e mínimo de respostas.",
    integra: `É o coração da configuração do fluxo. Concentra em um único node todas as variáveis:

Grupo do WhatsApp que recebe o relatório.

Instância da Evolution API.

Modelo de IA e o teto de tokens (16.000 — raciocínio + resposta JSON consomem desse teto).

Mínimo de respostas para a análise se sustentar (15 — abaixo disso, o fluxo para e avisa).

Versão da taxonomia de temas (nps-tax-v1).

Esse node nunca valida nada de propósito: ele não pode falhar, porque o caminho de erro também depende dele para saber para onde mandar o aviso.` },
  { no: "Anonimizar", icone: "escudo", curta: "Tira nome, e-mail e telefone antes da IA. O NPS é calculado aqui, não pelo modelo.",
    integra: `Nome, e-mail e telefone nunca saem do node Normalizar e Anonimizar. A IA recebe só um código (R01, R02…) e o texto. E-mail, telefone e o próprio nome escritos dentro das respostas também são removidos.

Todo número do relatório é calculado aqui, não pela IA.` },
  { no: "Analisar com IA", icone: "ia", curta: "Lê as respostas abertas e devolve temas, melhorias e alertas. Se a API oscilar, tenta de novo.",
    integra: `Chama a API da OpenAI com o pedido montado no node anterior. O modelo analisa os textos abertos e devolve:

Resumo executivo.
Pontos fortes por tema.
Melhorias por tema, com prioridade.
Leitura individual de cada detrator e cada neutro.
Classificação da pergunta "não voltou".
Alertas.
Recomendações priorizadas.

Tem retentativa (2 tentativas, 5 segundos entre elas) para cobrir instabilidades da API.` },
  { no: "Validar análise", icone: "busca", curta: "Confere cada citação com a resposta original. Se a frase não existe, ela sai.",
    integra: `A IA cita respostas pelo código. Validar Análise confere se cada trecho existe literalmente naquela resposta e descarta o que não bater. Contagem de menções também é recalculada aqui. Todo detrator e neutro aparece no PDF, mesmo que a IA tenha esquecido algum.` },
  { no: "Gerar PDF", icone: "papel", curta: "Transforma o relatório em PDF. Se algo falhar, o grupo recebe um aviso com o motivo.",
    integra: `Transforma o HTML em PDF de verdade, com retentativa e caminho de fallback caso falhe.

Nenhuma falha silenciosa: qualquer etapa que falhar cai aqui e manda um aviso legível no grupo: qual etapa, qual motivo e o que fazer. Ou chega o PDF, ou chega o aviso.` }
];
