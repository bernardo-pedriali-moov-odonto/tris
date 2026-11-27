# Guia de imagens e vídeos — TRIS

Os caminhos públicos `/brand/` e `/images/` correspondem às pastas `client/public/brand/` e `client/public/images/`.
Substitua cada espaço reservado enviando o arquivo com o nome exato abaixo; não é necessário alterar os componentes.
Imagens são carregadas automaticamente na próxima visita/recarregamento. Não publicar casos ou depoimentos sem autorização.

## Marca e retratos

| Arquivo em `client/public/` | Situação | Proporção |
| --- | --- | --- |
| `brand/logo-escura.jpg` | Recebido — logo original escuro, sem distorção | Original 9:16 |
| `brand/logo-clara.jpg` | Recebido — logo claro, favicon e imagem social | 1:1 |
| `brand/logo-transparente-branca.png` | Recebido — aplicado no cabeçalho e rodapé escuros | Original preservada, com margens transparentes removidas |
| `brand/logo-transparente-preta.png` | Recebido — disponível para fundos claros | Original preservada, com margens transparentes removidas |
| `images/dr-gabriel-lalla.jpg` | Recebido — seção do profissional | Enquadramento 3:4 |
| `images/destaque-editorial-tris.jpg` | Recebido — opcional, ativar `showAdditionalSpotlight` | 3:4 |
| `images/dr-gabriel-atendimento.jpg` | Recebido — foto principal do Hero e fundo mobile | Retrato vertical, enquadramento central |

## Clínica e atendimento — fotos recebidas e aplicadas

| Arquivo em `client/public/images/` | Uso e enquadramento |
| --- | --- |
| `clinica-fachada.jpg` | Destaque largo da galeria e fallback da localização |
| `clinica-sala-arcos.jpg` | Ambiente amplo com divisórias em arcos |
| `clinica-jardim-inverno.jpg` | Sala com vista para o jardim de inverno |
| `clinica-sala-harmonizacao.jpg` | Cadeira e TV, fotografia inteira sem recorte |
| `clinica-detalhe-acolhimento.jpg` | Luminária, painel e jardim, fotografia inteira sem recorte |
| `dr-gabriel-atendimento.jpg` | Hero (desktop e fundo mobile), com posição central |

As cinco fotos da clínica vieram em WebP e foram convertidas para os nomes JPEG solicitados. A galeria apresenta todas por inteiro com `object-contain`, sem zoom e com as legendas abaixo das imagens. Todas também podem ser ampliadas.

## Antes e depois — único caso real recebido

| Arquivo em `client/public/images/` | Uso |
| --- | --- |
| `antes-depois-frontal-antes.jpg` | Lado esquerdo do comparador frontal, proporção 3:4 |
| `antes-depois-frontal-depois.jpg` | Lado direito do comparador frontal, proporção 3:4 |
| `antes-depois-angulo-45.jpg` | Comparativo antes no topo e depois na base, com ampliação |

Os JPEGs do caso clínico foram preservados sem retoque, alteração de cor ou recompressão. O arquivo recebido como `antes-depos-angulo-45` foi normalizado para o nome solicitado. A seção utiliza apenas `featuredBeforeAfter`, sem filtros ou casos adicionais.

No comparador frontal, o enquadramento é alinhado pela altura e distância entre
as pupilas, usando apenas deslocamento, rotação e escala uniformes de exibição.
Não há alteração dos traços da paciente; as ampliações mostram os arquivos originais.

## Street View 360° e mapa

O link enviado foi configurado em `googleMapsLink`: <https://maps.app.goo.gl/kG6uJMbMzxTd4DCc8>. O botão de rotas usa as coordenadas do mesmo link. Este link abre o Google Maps, mas **não é um endereço de incorporação**.

O Street View já está incorporado e permite movimentar a visão dentro da página.
O endereço oficial foi copiado do compartilhamento do panorama da clínica no
Google Maps, sem necessidade de chave de API. Em desktop, a navegação é direta;
em celular, toque primeiro no botão de ativação.

Para substituir o panorama futuramente:

1. Abra o panorama no Google Maps e procure **Compartilhar / Incorporar imagem**.
2. Copie apenas o valor `src` do iframe gerado pelo Google.
3. Cole-o em `streetViewEmbedUrl` em `client/src/config/siteConfig.ts`.
4. Para o mapa tradicional, use **Compartilhar > Incorporar um mapa** e cole o `src` em `mapsEmbedUrl`.

Não cole o iframe completo nem o link curto nesses campos. `streetViewEmbedUrl`
contém o panorama oficial; `mapsEmbedUrl` continua vazio. A aba Mapa / Rotas
mantém a foto real da fachada e o botão de rotas enquanto não houver endereço de
incorporação do mapa tradicional.

Em celular/touch, o iframe começa bloqueado para não prender a rolagem. “Toque para navegar no Street View 360°” ativa a navegação; “Encerrar 360°” devolve a rolagem da página. Ao trocar de aba, a proteção é reativada. O mapa tradicional recebe a mesma proteção.

## Relatos — todos aguardando envio e autorização

| Arquivo em `client/public/images/` | Proporção |
| --- | --- |
| `relato-video-01.mp4`, `relato-video-01.jpg` | Vídeo e capa 9:16 |
| `relato-video-02.mp4`, `relato-video-02.jpg` | Vídeo e capa 9:16 |
| `relato-video-03.mp4`, `relato-video-03.jpg` | Vídeo e capa 9:16 |
| `relato-print-01.jpg` | 4:3 |
| `relato-print-02.jpg` | 4:3 |
| `relato-print-03.jpg` | 4:3 |
| `relato-print-04.jpg` | 4:3 |

Configure `videoTestimonials[].source` em `client/src/config/siteConfig.ts` com `/images/relato-video-01.mp4` ou URL externa autorizada para ativar o player/link. As capas e prints usam fallback automático.

## Dados a confirmar antes da campanha

WhatsApp oficial, endereço, horários e CRO já foram informados pela clínica e configurados em `client/src/config/siteConfig.ts`. Confirmar ainda especialidades e prazo da campanha. Se o telefone for removido da configuração, os CTAs levam à seção de contato, sem abrir um número fictício.

O contato da página acontece diretamente pelo WhatsApp, sem formulário ou cadastro. Os botões estão ativos com o número oficial; o telefone exibido também permite iniciar uma ligação. A seção de histórias reais foi retirada da página; os arquivos de relatos acima ficam apenas como referência caso a clínica decida reativá-la.
O retrato editorial extra fica desativado por padrão: não atribuir nome ou profissão sem confirmação.
