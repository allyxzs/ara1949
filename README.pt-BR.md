# ara1949 · Feijoada Gathering Planner

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

<img src="assets/logo.svg" width="96" alt="logo">

**Feijão preto, acompanhamentos e cronograma de encontro em volta de uma panela grande.**

## O que faz

Planeja um encontro de feijoada para 2-100 convidados: feijão preto seco, divisão das carnes, arroz, couve, farofa, laranjas, vinagrete e torresmo por nível de apetite, tamanho da panela e cronograma do molho ao servir, com alertas de dessalga.

## Demo (determinística, offline)

```bash
./bin/ara1949 demo
./bin/ara1949 plan exemplo/plan.json
```

```json
{
  "guests": 10,
  "appetite": "hearty",
  "beans_dry_kg": 1.17,
  "meats_kg": {
    "charque": 1.08,
    "paio": 0.68,
    "linguica_calabresa": 0.68,
    "costelinha": 0.95
  },
  "sides": {
    "rice_dry_kg": 1.04,
    "couve_kg": 0.78,
    "farofa_kg": 0.46,
    "vinagrete_kg": 0.65,
    "torresmo_kg": 0.52,
    "oranges_units": 7
  },
  "pot_l": 11.7,
  "timeline": [
    "day_before: soak beans 12h, desalt meats with water changes",
    "morning: brown meats, start beans with bay leaves",
    "midday: join meats and beans, simmer low and slow",
    "before_serving: rice, couve, farofa, vinagrete, orange slices",
    "serve: rest the pot 15 min, torresmo on top"
  ],
  "warnings": [
    "soak_beans",
    "desalt_meats"
  ]
}
```

![Screenshot](assets/print.png)

Gráfico gerado pela própria ferramenta (`./bin/ara1949 grafico assets/grafico.svg`):

![grafico](assets/grafico.svg)

## Como rodar

```bash
./bin/ara1949 serve        # http://127.0.0.1:19490
./bin/ara1949 --version
make check
```

Depois abra o endereço impresso (só 127.0.0.1). A interface é trilíngue: inglês padrão, com seletor PT/ES e preferência salva.

## API local

| Endpoint | Description |
|---|---|
| `GET /api/health` | `{"ok":true,"agente":"ara1949","porta":19490}` — checagem de saúde |
| `GET /api/demo` | resultado demo determinístico |
| `POST /api/plan` | cálculo principal, corpo JSON como `exemplo/plan.json` |

## Testes

```bash
make check
```

Os testes cobrem cálculos do núcleo, validação, determinismo do gráfico, a página trilíngue (mesmas chaves i18n em EN/PT/ES, seletor, localStorage) e os três READMEs.

## Privacidade

Tudo roda localmente em 127.0.0.1 com zero dependências: sem chamadas de rede, sem telemetria, sem conta. Suas entradas nunca saem da sua máquina.

## Limites honestos

Quantidades são estimativas de planejamento; apetites e cortes variam. Siga segurança alimentar em molho, dessalga, refrigeração e reaquecimento, e ofereça panela sem carne quando convidados precisarem.

## Licença

MIT © 2026 allyxzs. Parte da família ARA (19xx · Comida, Sabor & Origens).
