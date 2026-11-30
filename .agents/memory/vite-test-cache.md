---
name: Caches Vite independentes
description: Por que os servidores da aplicação e dos testes precisam de caches de dependências separados.
---

Manter caches Vite distintos para a aplicação e para o servidor de fixtures dos testes de navegador.

**Why:** Rodar os dois com configurações diferentes e cache compartilhado invalidou dependências já otimizadas da aplicação. O servidor continuou ativo, mas o preview ficou em branco com respostas 504 “Outdated Optimize Dep”, enquanto os testes passaram.

**How to apply:** Ao criar ou modificar um servidor Vite de testes, não reutilizar o cache da aplicação. Em verificações paralelas, conferir também o preview real; o sucesso dos testes isolados não prova que as dependências do servidor principal continuaram válidas.
