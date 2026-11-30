# Automação de testes — desafio Outsera

Testes automatizados de API e de interface, em TypeScript com Playwright. A parte de API valida os
endpoints de reserva (incluindo autenticação e cenários negativos); a de interface percorre login e
checkout de uma loja, escrita em Gherkin.

Os dois sites são demos públicas:

- API: restful-booker.herokuapp.com
- Loja: practicesoftwaretesting.com

## Ferramentas

Node 20 ou superior, TypeScript, Playwright e playwright-bdd (para o Gherkin). Instalação: `npm ci` e
`npx playwright install chromium`.

## Estrutura

```
src/
  config.ts       dados de acesso e de teste
  api/            cliente HTTP, dados de exemplo e tipos
  pages/          uma classe por tela
tests/
  api/            testes de API e fixtures
  e2e/features/   cenários em Gherkin
  e2e/steps/      implementação dos passos
scripts/          verificação dos sites antes de rodar
docs/             relatório e prints
```

## Como rodar

```bash
npm run test:api       # 22 testes de API
npm run test:e2e       # 8 cenários de interface
npm test               # os dois
npm run report         # abre o relatório
```

Também tem `npm run test:e2e:ui`, que abre o modo visual do Playwright e ajuda a explicar o fluxo, e
`npm run verificar-sites`, que checa se as demos estão no ar antes de rodar.

## O que está coberto

API: health check, listagem, busca por id e por nome, criação, atualização (completa e parcial) e
exclusão — cada um com o cenário positivo e o negativo (sem token, token inválido, id inexistente, campos
faltando, JSON inválido). Autenticação com credencial válida, senha errada, usuário inexistente e payload
vazio.

Interface: login com sucesso, senha errada, usuário não cadastrado e campos em branco; compra completa
(carrinho, endereço, cartão e nota fiscal); e os negativos de endereço incompleto, cartão inválido e
cartão vencido.

## Relatórios

Cada execução gera `reports/html` (abre com `npm run report`), `reports/results.json` e
`reports/junit.xml`. Quando um teste falha, ficam screenshot, vídeo e trace em `test-results/`.

O resumo da última execução e os problemas que encontrei nos sites estão em
[docs/relatorio.md](docs/relatorio.md).

## Pipeline

Dois jobs no GitHub Actions, um para API e outro para E2E, rodando em push e pull request. Cada um salva
o relatório como artefato.

O job de E2E confere antes se o site está acessível: a loja demo usa proteção anti-bot e, de vez em
quando, responde 403 para IP de servidor. Quando isso acontece, o job avisa no log e o E2E fica para a
execução local. Não é sempre: depende do momento em que o pipeline roda.

## Observações

- O checkout da loja tem um problema no endereço: ao consultar o CEP ele às vezes apaga país e CEP, e o
  botão de avançar trava. Deixei o contorno em `src/pages/checkout.ts`, com comentário no local.
- A API responde 500 quando falta campo obrigatório e 200 com "Bad credentials" quando a senha está
  errada. Registrei o comportamento real nos testes.
- A parte de mobile (Appium) era opcional e não foi feita.

Jessica Sales
