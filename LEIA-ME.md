# Site univerSUS (estático)

Abra `index.html` no navegador; não há dependências nem build obrigatório.

## Editar textos
1. Altere `fonte/conteudo.mjs` (textos conforme `referencias/univerSUS_Reformulacao_Textual.txt`).
2. Regere as páginas: `node fonte/gerar.mjs` (dentro desta pasta, Node 18+).

Estilos em `estilo.css`, comportamento em `app.js`, imagens em `assets/`.

Logos: `logo-branco.png` (fundos escuros), `logo-petroleo.png` (fundos claros, transparente),
`logo-universus.png` (recorte original com fundo branco).

Animações: todas respeitam a preferência "reduzir movimento" do sistema operacional
(nesse caso o conteúdo aparece direto, sem efeitos). Holofote, paralaxe e inclinação dos
cartões só existem com mouse.

## Formulário de demonstração
Sem destino configurado, o formulário exibe o aviso "Solicitações temporariamente indisponíveis", fica com os campos desabilitados e as etapas de atendimento ficam ocultas (nenhum dado é transmitido). Com o destino configurado, `app.js` retira o aviso, habilita os campos e publica as etapas.
Para ativar, defina `ENDPOINT_CONTATO` no topo de `app.js` com a URL HTTPS de um CRM/webhook que aceite POST JSON
(cabeçalho `Idempotency-Key`). A mensagem de sucesso só aparece após resposta 2xx.

## Pendências herdadas da homologação (não resolvidas aqui)
Domínio/HTTPS, destino do formulário, Política de Privacidade e Termos de Uso aprovados,
conferência dos dados cadastrais da Code, homologação do slogan. Clientes, casos e blog
ficam fora do site até haver conteúdo autorizado.
