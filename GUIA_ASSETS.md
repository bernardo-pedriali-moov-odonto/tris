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
| `images/hero-harmonizacao.jpg` | Aguardando — retrato principal e fundo mobile | 4:5 ou 3:4 |

## Clínica — fotos aguardando envio

| Arquivo em `client/public/images/` | Proporção |
| --- | --- |
| `clinica-cadeira-massagem.jpg` | 3:2 |
| `clinica-jardim-inverno.jpg` | 3:2 |
| `clinica-menu-exclusivo.jpg` | 3:2 |
| `clinica-ambiente.jpg` | 3:2 |

## Antes e depois — todos aguardando envio e autorização

Todos os pares devem ter proporção 4:5, ângulo e iluminação consistentes.

| Antes em `client/public/images/` | Depois em `client/public/images/` |
| --- | --- |
| `antes-depois-01-antes.jpg` | `antes-depois-01-depois.jpg` |
| `antes-depois-02-antes.jpg` | `antes-depois-02-depois.jpg` |
| `antes-depois-03-antes.jpg` | `antes-depois-03-depois.jpg` |
| `antes-depois-04-antes.jpg` | `antes-depois-04-depois.jpg` |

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

Em `client/src/config/siteConfig.ts`, confirmar WhatsApp oficial, endereço, horários, CRO, especialidades e prazo da campanha. Enquanto o telefone estiver sem configuração, os CTAs levam à seção de contato, sem abrir um número fictício.

O contato da página acontece diretamente pelo WhatsApp, sem formulário ou cadastro. Configure o número oficial para ativar o botão. A seção de histórias reais foi retirada da página; os arquivos de relatos acima ficam apenas como referência caso a clínica decida reativá-la.
O retrato editorial extra fica desativado por padrão: não atribuir nome ou profissão sem confirmação.
