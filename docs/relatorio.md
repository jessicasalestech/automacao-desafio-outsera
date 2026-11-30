# Resultado da execução

Execução local, 30/11/2026, Node 24 no Windows.

| Suíte | Testes | Passaram | Falharam | Tempo |
| --- | --- | --- | --- | --- |
| API | 22 | 22 | 0 | ~10 s |
| Interface (Gherkin) | 8 | 8 | 0 | ~2 min |

Os relatórios ficam em `reports/html`, `reports/results.json` e `reports/junit.xml`. Se algum teste
falhar, o Playwright guarda screenshot, vídeo e trace em `test-results/`.

## Problemas encontrados nos sites

| Onde | O que acontece | Gravidade |
| --- | --- | --- |
| API, POST /booking | Sem os campos obrigatórios devolve 500, quando o esperado seria 400 | média |
| API, POST /auth | Senha errada devolve 200 com "Bad credentials" no corpo | alta |
| API, DELETE /booking/:id | Excluir a mesma reserva duas vezes devolve 405, e não 404 | baixa |
| Loja, endereço | A consulta de CEP apaga país e CEP e trava o botão de avançar do checkout | alta |
| Loja, pagamento | O botão de pagar fica habilitado com o cartão vazio e o clique não mostra erro | média |

Deixei todos cobertos por teste, então se os sites forem corrigidos os testes avisam.

## Evidências

- `docs/evidence/01-login-invalido.png`
- `docs/evidence/02-checkout-sucesso.png`
- `docs/evidence/03-cartao-invalido.png`
- `docs/evidence/04-cartao-vencido.png`

## Observações

A suíte de interface roda com um worker só, porque a conta da demo é compartilhada e o carrinho fica no
servidor. No GitHub Actions a suíte de API roda completa; a de interface depende do acesso ao site, que
bloqueia IP de servidor.
