# ara1949 · Feijoada Gathering Planner

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

<img src="assets/logo.svg" width="96" alt="logo">

**Frijoles negros, acompañamientos y cronograma de reunión alrededor de una olla grande.**

## Qué hace

Planea una reunión de feijoada para 2-100 invitados: frijoles negros secos, desglose de carnes, arroz, couve, farofa, naranjas, vinagrete y torresmo por nivel de apetito, tamaño de olla y cronograma del remojo al servir, con avisos de desalado.

## Demo (determinística, sin conexión)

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

Gráfico generado por la propia herramienta (`./bin/ara1949 grafico assets/grafico.svg`):

![grafico](assets/grafico.svg)

## Cómo ejecutarlo

```bash
./bin/ara1949 serve        # http://127.0.0.1:19490
./bin/ara1949 --version
make check
```

Luego abre la dirección impresa (solo 127.0.0.1). La interfaz es trilingüe: inglés por defecto, con selector PT/ES y preferencia guardada.

## API local

| Endpoint | Description |
|---|---|
| `GET /api/health` | `{"ok":true,"agente":"ara1949","porta":19490}` — revisión de salud |
| `GET /api/demo` | resultado demo determinístico |
| `POST /api/plan` | cálculo principal, cuerpo JSON como `exemplo/plan.json` |

## Pruebas

```bash
make check
```

Las pruebas cubren cálculos del núcleo, validación, determinismo del gráfico, la página trilingüe (mismas claves i18n en EN/PT/ES, selector, localStorage) y los tres README.

## Privacidad

Todo corre localmente en 127.0.0.1 con cero dependencias: sin llamadas de red, sin telemetría, sin cuenta. Tus entradas nunca salen de tu máquina.

## Límites honestos

Las cantidades son estimaciones de planificación; apetitos y cortes varían. Sigue seguridad alimentaria en remojo, desalado, refrigeración y recalentado, y ofrece olla sin carne cuando los invitados lo necesiten.

## Licencia

MIT © 2026 allyxzs. Parte de la familia ARA (19xx · Comida, Sabor y Orígenes).
