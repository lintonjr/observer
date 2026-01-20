# Observer (Design Pattern) — Node.js + TypeScript

O **Observer** é um padrão comportamental que cria uma relação **1→N** entre objetos: quando o **Subject (Observable)** muda de estado, ele **notifica automaticamente** vários **Observers (assinantes)**.

---

## Por que ele existe?

Para evitar acoplamento direto do tipo:

- “Quando X acontecer, chame manualmente A, B, C…”

Em vez disso, você publica um evento no Subject e quem estiver inscrito reage.

---

## Conceitos principais

### Subject (Observable)
- Mantém uma lista de observers inscritos.
- Expõe métodos típicos:
  - `subscribe(observer)`
  - `unsubscribe(observer)`
  - `notify(event)`

### Observer
- Um objeto (ou função) com um método `update(event)` (ou callback) que é chamado pelo Subject.

---

## Quando usar

Use Observer quando:
- Você quer **reagir a mudanças** sem acoplar quem dispara ao que reage.
- Você precisa de **plugins**, **listeners**, **notificações**, **eventos de domínio**, **integrações** (ex.: enviar e-mail, registrar log, atualizar cache).

Exemplos comuns:
- “Pedido pago” notifica: faturamento, estoque, envio, analytics.
- “Usuário cadastrado” notifica: boas-vindas, CRM, auditoria.

---

## Vantagens e desvantagens

### Vantagens
- Baixo acoplamento entre emissor e assinantes
- Fácil adicionar/remover reações sem mexer no fluxo principal
- Bom para arquitetura orientada a eventos

### Desvantagens
- Pode ficar difícil rastrear “quem reagiu ao quê”
- Ordem de execução pode importar (e gerar bugs)
- Risco de vazamento de memória se você não der `unsubscribe`

---
