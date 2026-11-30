---
name: Compatibilidade React DOM
description: Divergências observadas entre as definições TypeScript e o suporte do React instalado a atributos nativos.
---

Ao usar prioridade de carregamento em imagens no React 18, enviar o atributo nativo `fetchpriority` em minúsculas.

**Why:** As definições TypeScript aceitam `fetchPriority`, mas o React instalado emite um aviso de propriedade DOM desconhecida para essa grafia. A checagem de tipos sozinha não detectou a incompatibilidade.

**How to apply:** Preservar a prioridade nativa sem avisos no console. Ao atualizar o React, rever essa adaptação conforme o suporte da versão realmente instalada.
