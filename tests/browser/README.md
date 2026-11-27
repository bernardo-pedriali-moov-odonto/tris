# Página TRIS e LocationMap: regressões no navegador

```sh
npx playwright install chromium
npm run test:browser
```

No Replit/Nix, o Chromium instalado em `.replit` é usado automaticamente,
pois já inclui as bibliotecas do sistema. Fora desse ambiente, se não houver
`chromium` no PATH, é usado o navegador baixado pelo Playwright.

Os projetos Chromium simulam Pixel 7 (touch) e desktop. O Playwright inicia e
encerra um Vite separado na porta 5173; não é necessário banco de dados nem
iniciar a aplicação. A porta precisa estar livre.
O comando também verifica os tipos TypeScript da suíte. Os cenários específicos
de celular são ignorados no projeto desktop, e vice-versa.

A página em `fixtures/` importa o componente e o CSS reais e altera apenas sua
cópia em memória da configuração. As incorporações usam `map-frame.html`, com
um botão que registra interações e consome gestos, sem acessar o Google.
Requisições externas, incluindo fontes, são bloqueadas. As URLs oficiais em
`client/src/config/siteConfig.ts` não são modificadas.

Os testes verificam:
- abas, painel e links externos de localização e rotas;
- fachada quando nenhuma incorporação foi configurada ou só uma foi;
- bloqueio inicial, ativação, interação dentro do iframe, encerramento e reativação;
- restauração do bloqueio ao trocar de aba, nos dois sentidos;
- rolagem real por gesto touch sobre o mapa protegido, antes e após encerrar;
- navegação direta no desktop, sem a proteção de toque.

`landing.spec.ts` usa uma segunda página isolada que importa a landing page real,
sem alterar configurações. Confere a ordem atual das seções, o Hero no celular,
o contato sem cadastro, os textos sazonais, o comparador por teclado, as ampliações,
as cinco fotos completas, o FAQ com prazo e o respeito à redução de movimento.

`Input.dispatchTouchEvent` usa o protocolo do Chromium para enviar gestos reais.
Os resultados, screenshots de falha e traces ficam em
`generated-artifacts/playwright/`, ignorado no Git e na publicação.
Para inspecionar uma falha: `npx playwright show-trace <caminho-do-trace.zip>`.
