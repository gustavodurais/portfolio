/* ============================================================
   COMO ADICIONAR UM PROJETO
   Copie um bloco { ... }, troque os textos e salve. A lista, os
   filtros e a contagem se ajustam sozinhos.

   id        texto curto, sem espaço nem acento (vira o link #id)
   nome      nome do projeto
   resumo    uma frase: o que ele faz
   prova     competências que ele demonstra (criam os filtros)
   destaque  true = aparece grande, na ordem deste arquivo
   problema, solucao   um parágrafo cada
   decisoes  lista de escolhas técnicas
   imagem    { src, alt, legenda }  use só telas com dados fictícios
   fluxo     [["icone","Node","o que faz"], ...]  desenha um diagrama
   visual    "edicoes" ou "vetores": gráficos próprios, em js/site.js
   link      endereço público (opcional)
   Ícones: entrada, codigo, ia, banco, busca, escudo, papel, envio, pessoa
   ============================================================ */
window.PROJETOS = [
  {
    id: "prospeccao", nome: "Prospecção regional", destaque: true,
    resumo: "Uma skill para o Claude que pesquisa empresas de uma região, verifica cada uma e entrega um relatório de oportunidades.",
    prova: ["Engenharia de prompts", "Criação de skills", "Pesquisa com IA", "JavaScript"],
    problema: "Lista de prospecção costuma ser só nome e telefone. Quem vende não sabe por que ligar, e uma IA sem regras preenche as lacunas com invenção.",
    solucao: "Transformei o processo de pesquisa em uma skill com critérios fixos. Cada empresa vira uma ficha: situação do site, contatos publicados, diagnóstico, fontes, abordagem sugerida e o que ainda precisa ser confirmado.",
    decisoes: [
      "Só fontes públicas, listadas em cada ficha.",
      "O que não foi encontrado aparece como não encontrado.",
      "Classificação A, B ou C: a IA também precisa dizer quando a oportunidade é fraca.",
      "Os dados ficam em JSON e um script em Node.js monta o relatório e o PDF. O modelo não mexe no layout."
    ],
    visual: "edicoes"
  },
  {
    id: "creative-intelligence", nome: "Creative Intelligence", destaque: true,
    resumo: "Toda segunda-feira, compara os anúncios novos com o histórico e envia no WhatsApp um guia do que repetir, evitar e testar.",
    prova: ["RAG", "Bancos vetoriais", "n8n", "Estatística", "Engenharia de prompts"],
    problema: "Criar anúncios bons exige lembrar o que já foi testado e separar padrão real de coincidência.",
    solucao: "O fluxo transcreve e analisa cada criativo, gera embeddings de 1.536 dimensões e consulta o Pinecone. Os vizinhos recuperados viram precedente: a sugestão da IA parte do que já aconteceu, com o resultado lido no Postgres.",
    decisoes: [
      "A busca vetorial aponta quase duplicados e contraexemplos.",
      "Os números saem do código (Fisher, Mann-Whitney e Benjamini-Hochberg). A IA só redige.",
      "Categorias travadas por JSON Schema e conferidas de novo em código.",
      "75 nodes funcionais e 65 notas de documentação no mesmo fluxo."
    ],
    visual: "vetores"
  },
  {
    id: "objecoes", nome: "Análise de objeções em calls", destaque: true,
    resumo: "Lê a transcrição de uma venda, separa as objeções reais e escreve rascunhos de resposta para o time revisar.",
    prova: ["Agentes de IA", "Engenharia de prompts", "n8n", "Supabase"],
    problema: "A mesma objeção aparece dita de dez jeitos. Catalogar à mão é lento, e uma IA sozinha aceita qualquer frase como objeção.",
    solucao: "Dividi o trabalho em três etapas de IA: uma encontra, outra critica e só então a terceira escreve. A segunda tem poder de veto.",
    decisoes: [
      "A extração considera só a fala do lead.",
      "O avaliador aplica 8 critérios. Resposta ilegível conta como veto.",
      "DeepSeek é o modelo principal; o Gemini assume se ele falhar.",
      "O resultado é um rascunho para revisão humana."
    ],
    fluxo: [
      ["entrada", "Transcrição", "A call chega por webhook."],
      ["busca", "Identificar", "O primeiro agente separa as objeções, com tipo e intensidade."],
      ["escudo", "Avaliar", "O segundo aplica o checklist, compara com as já cadastradas e pode vetar."],
      ["ia", "Modelar", "O terceiro escreve causa raiz, pergunta de clareza e quatro scripts."],
      ["banco", "Guardar", "O rascunho vai para o Supabase e aguarda revisão."]
    ]
  },
  {
    id: "repasse", nome: "Repasse", destaque: true,
    resumo: "Um relay de webhooks: recebe o evento, guarda e insiste na entrega até o destino responder.",
    prova: ["Python", "TypeScript", "APIs e webhooks", "PostgreSQL", "Testes e CI"],
    problema: "Se o sistema de destino estiver fora do ar no momento do aviso, o pagamento ou o lead simplesmente se perde.",
    solucao: "O Repasse responde na hora, grava no PostgreSQL e um worker separado cuida das entregas. O que falha de vez vai para uma fila, com reenvio em um clique.",
    decisoes: [
      "Idempotência garantida por constraint no banco: dois envios iguais geram um evento só.",
      "Assinatura HMAC conferida na entrada e gerada na saída.",
      "Espera crescente entre tentativas, respeitando o Retry-After.",
      "Sobe com Docker Compose, com testes automatizados e CI."
    ],
    imagem: { src: "img/repasse.webp", alt: "Painel do Repasse: um evento com três tentativas de entrega para dois destinos, uma falhou e a outra foi entregue", legenda: "Tela real do projeto, com dados fictícios." }
  },
  {
    id: "nps", nome: "NPS de eventos",
    resumo: "Lê as respostas de um evento, calcula o NPS e entrega o relatório em PDF no WhatsApp.",
    prova: ["n8n", "Engenharia de prompts", "APIs e webhooks", "Privacidade de dados"],
    problema: "Ler todas as respostas abertas de um evento levava tempo, e resumos de IA podiam citar frases que ninguém disse.",
    solucao: "O fluxo remove os dados pessoais, pede a análise e confere cada citação contra o texto original antes de montar o PDF.",
    decisoes: ["A IA recebe só um código e o texto anonimizado.", "Citação que não existe na resposta é descartada.", "Qualquer falha gera um aviso no grupo, com o motivo."],
    imagem: { src: "img/nps.webp", alt: "Relatório de NPS com nota 65, distribuição das notas e respostas por dia", legenda: "Prévia do relatório, com evento e respostas fictícios." }
  },
  {
    id: "briefing", nome: "Briefing de qualificação",
    resumo: "Transforma a transcrição da reunião em uma análise de qualificação dentro do CRM.",
    prova: ["Agentes de IA", "n8n", "APIs e webhooks"],
    problema: "Uma reunião traz muita informação, e o vendedor precisa do essencial à mão antes do próximo contato.",
    solucao: "O fluxo acha a transcrição no Google Drive, confere se ela é mesmo daquele lead e aciona três agentes para a análise BANT, gravada como nota no Pipedrive.",
    decisoes: ["Sem transcrição confiável, registra revisão manual em vez de adivinhar.", "Um formulário permite informar o documento certo.", "O responsável é avisado no WhatsApp."],
    fluxo: [["entrada", "Negócio", "Chega o ID do Pipedrive."], ["escudo", "Conferir", "A transcrição é desse lead?"], ["ia", "Analisar", "Três agentes avaliam a qualificação."], ["envio", "Registrar", "Notas no CRM e aviso no WhatsApp."]]
  },
  {
    id: "bdr", nome: "Convites para eventos",
    resumo: "Seis fluxos que encontram empresas por nicho, enviam o convite e acompanham quem retirou o ingresso.",
    prova: ["n8n", "Supabase", "APIs e webhooks", "Agentes de IA"],
    problema: "Convidar empresas para um evento dependia de pesquisa e mensagens feitas uma a uma.",
    solucao: "Busca por nicho e região, frase de abertura escrita por IA para cada segmento e o estado de cada lead guardado no Supabase.",
    decisoes: ["Rodízio de nichos pela data do último uso.", "Antes do envio, o fluxo exclui quem já foi contatado.", "70 nodes funcionais, com o retorno do ingresso integrado ao Notion."],
    fluxo: [["busca", "Buscar", "Empresas por nicho e DDD."], ["banco", "Guardar", "Só os leads novos, no Supabase."], ["ia", "Escrever", "Uma abertura por segmento."], ["envio", "Acompanhar", "Envio e ingresso retirado."]]
  },
  {
    id: "nfse", nome: "Conferência de NFS-e",
    resumo: "Compara notas de serviço em XML e PDF com a planilha da empresa e aponta as divergências.",
    prova: ["JavaScript", "Regra fiscal", "Privacidade de dados"],
    problema: "Cada prefeitura usa um layout de nota. Conferir valor, CNPJ e retenções uma a uma era lento e sujeito a erro.",
    solucao: "Construí a ferramenta a partir do que vivi no setor fiscal. Ela extrai os dados, padroniza e classifica cada nota como conferida, divergente ou ausente.",
    decisoes: ["Tudo roda no navegador: nenhuma nota sai do computador.", "Confere INSS, PIS, COFINS, CSLL, ISS e IR.", "Mostra qual padrão extraiu cada campo."],
    imagem: { src: "img/nfse.webp", alt: "Lista de notas conferidas, com itens corretos, divergentes e faltantes", legenda: "Tela com notas e CNPJs fictícios." },
    link: "https://github.com/gustavodurais/validacao_nfs"
  },
  {
    id: "brasa", nome: "Brasa",
    resumo: "Cardápio digital em que o pedido sai da mesa e aparece na cozinha em tempo real.",
    prova: ["JavaScript", "Tempo real", "Testes e CI"],
    problema: "Pedido anotado à mão atrasa, se perde e não deixa histórico.",
    solucao: "O cliente pede pelo celular e acompanha o preparo. A cozinha recebe na hora, com alerta para pedido atrasado e estatísticas do dia.",
    decisoes: ["Back-end em Node.js sem dependências externas, com SQLite.", "O servidor recalcula todos os preços.", "SSE no lugar de WebSocket, porque o aviso só vai em uma direção."],
    imagem: { src: "img/brasa.webp", alt: "Quadro da cozinha com pedidos pendentes, em preparo, prontos e entregues", legenda: "Quadro da cozinha, com pedidos de demonstração." },
    link: "https://github.com/gustavodurais/cardapio_digital"
  },
  {
    id: "corre", nome: "Corre, em desenvolvimento",
    resumo: "App Android que calcula o lucro real de uma corrida para motoristas de aplicativo.",
    prova: ["Kotlin", "Produto"],
    problema: "O valor que aparece na oferta não desconta combustível, manutenção nem contas fixas.",
    solucao: "O motorista cadastra o carro e a meta, e o app mostra se a corrida compensa. A primeira versão funciona só no aparelho.",
    decisoes: ["Motor de cálculo separado do app.", "Decisões de arquitetura registradas em documentos.", "Só avança para servidor e loja depois da validação com um motorista."],
    fluxo: [["entrada", "Carro e meta", "Cadastro em três passos."], ["codigo", "Calcular", "Custo por km e lucro da oferta."], ["pessoa", "Decidir", "O app mostra se compensa."]]
  }
];
