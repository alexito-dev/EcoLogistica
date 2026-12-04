[⬅️ Volver al README Principal](../../README.md)

# Radiadores de Información (Information Radiators)

| Proyecto | Marco Ágil Utilizado | Versión |
|---|---|---|
| EcoLogística Huancayo (DistriRápido S.A.C.) | Scrum híbrido: 4 sprints (ECO Sprint 1, 2 y 3 en Jira, más el Sprint 4 de cierre técnico) dentro de un cronograma predictivo de hitos (Acta). Tablero Jira del proyecto `ECO` y ramas cortas `sprint-N/*` en GitHub. | 1.0.0 |

Los gráficos 1 a 3 son capturas del tablero Jira del proyecto (`continental-team-ecologistica.atlassian.net`, proyecto `ECO`), tomadas el 04/12/2026.

---

## 1. Burndown Chart (Trabajo Restante)

![Burndown Chart](evidencias/radiador-01-burndown.png)

**Análisis de velocidad y tasa de finalización:**

- **Sprint 1:** compromiso de 10 puntos (ECO-9 y ECO-15) y velocidad 0 al corte del 28/09. La línea de trabajo restante quedó plana frente a la ideal porque no había código base. ECO-9 se completó después del corte y no se imputó al sprint.
- **Sprint 2:** 10 de 10 puntos (ECO-12 y ECO-19) en `Listo` al 09/10.
- **Sprints 3 y 4:** las tarjetas de una parte del alcance se crearon tarde o sin estimar (ECO-22, ECO-23 y ECO-24, y el trabajo de Conducción). Por eso su burndown no representa todo el trabajo hecho.

Velocidad medible: **0 y 10 puntos** en los dos sprints con estimación completa. Lección: sin tarjetas estimadas al inicio del sprint, el burndown pierde su valor como radiador ([lecciones aprendidas](07%20Reporte%20Final%20de%20Lecciones%20Aprendidas%20V_1_0_0.md)).

## 2. Burnup Chart (Trabajo Completado y Cambios de Alcance)

![Burnup Chart](evidencias/radiador-02-burnup.png)

**Análisis de crecimiento de alcance vs. trabajo aceptado:**

- La línea de alcance sube en dos momentos: con el replanteamiento funcional del 09/10 (ECO-16 y ECO-20 como habilitadores) y con la regularización del 30/10 (ECO-22 a ECO-25). Ese crecimiento corresponde a trabajo que ya existía y se registró tarde, no a alcance nuevo del cliente.
- El trabajo aceptado sube en escalones con los cierres del 09/10 y del 30/10. La brecha entre las dos líneas es el backlog diferido: ECO-13, ECO-14, ECO-15, ECO-21, ECO-24, ECO-26 y ECO-27 al 30/10.
- El tablero de requisitos del [documento 04](04%20Tableros%20de%20Control%20-%20H%C3%ADbridos%20V_1_0_0.md#32-flujo-acumulado--áreas-apiladas) completa esta lectura con los 24 RF: 10 cumplidos, 10 parciales y 4 diferidos al cierre.

## 3. Task Board / Tablero Kanban

![Task Board](evidencias/radiador-03-kanban.png)

**Análisis de flujo y cuellos de botella identificados:**

1. **Arranque (semanas 1–6):** todo en `Por hacer`. El cuello de botella fue la ausencia de código base y de un stack estable (IMP-007), no la capacidad del equipo.
2. **Revisión y QA:** ECO-11 (geocodificación) quedó en revisión de QA. Las tarjetas esperan en esa columna porque una sola persona cubre calidad y operaciones.
3. **Registro tardío:** parte del trabajo se hizo en GitHub sin pasar por el tablero. Por eso el tablero muestra menos tarjetas en curso de las que hubo en realidad: el radiador dejó de reflejar el flujo real.

Acción adoptada: en la fase siguiente, ninguna rama `sprint-N/*` se abre sin su tarjeta en `En curso`, y el WIP se limita a 2 por persona.

## 4. Mood Chart (Estado de Ánimo del Equipo)

Escala: 5 = 😀 muy bien · 4 = 🙂 bien · 3 = 😐 neutral · 2 = 🙁 mal · 1 = 😞 muy mal. Cada integrante registra su propio valor; nadie lo completa por otra persona.

| Integrante / Rol | Sprint 1 | Sprint 2 | Sprint 3 | Sprint Final |
|---|:---:|:---:|:---:|:---:|
| Zorrilla Apumayta, Alex Jesus — Director del proyecto | — | — | — | — |
| Anco Porras, Jhean Pier Julio — Arquitecto / servicios API | — | — | — | — |
| Hilario Talavera, Alexander Daniel — Optimización | — | — | — | — |
| Vera Zea, Jhoanna Hade — Interfaz / experiencia de usuario | — | — | — | — |
| Isidro Casio, Jose Luis — Calidad / operaciones | — | — | — | — |

«—» = valor aún no registrado por la persona.

**Interpretación del clima laboral:** el equipo no registró el estado de ánimo durante los sprints. Ninguna de las cuatro retrospectivas incluyó una medición de ánimo, así que la tabla se completa al cierre con la percepción de cada integrante y no se reconstruyen valores. Lo que sí está documentado en las retrospectivas es la presión de los sprints 1 y 3: un compromiso optimista sin capacidad medida y una regularización administrativa de Jira. También consta el cambio en el Sprint 4, con más trabajo automatizado y menos retrabajo manual. Para la fase siguiente, el ánimo se registra en cada daily o al cierre de cada sprint.

## 5. Tableros de Retrospectiva

**Evidencia:**

![Retrospectiva](evidencias/radiador-05-retrospectiva.png)

Fuente completa: [Retrospectiva del Sprint 4](../03%20Implementaci%C3%B3n/Sprint%2004/02%20Retrospectiva%20del%20Sprint%20V_1_0_0.md). Anteriores: [Sprint 1](../03%20Implementaci%C3%B3n/Sprint%2001/04%20Retrospectiva%20del%20Sprint%20V_1_0_0.md), [Sprint 2](../03%20Implementaci%C3%B3n/Sprint%2002/04%20Retrospectiva%20del%20Sprint%20V_1_0_0.md) y [Sprint 3](../03%20Implementaci%C3%B3n/Sprint%2003/02%20Retrospectiva%20del%20Sprint%20V_1_0_0.md).

| Lo que funcionó bien | Oportunidades de mejora | Acciones implementadas |
|---|---|---|
| Cuatro capas de verificación automática (CI, pruebas en tres navegadores, Lighthouse y OpenSpec); documentación que separa lo medido de lo pendiente; pruebas aisladas con datos temporales; seguridad por defecto (TOTP cifrado y cookies `HttpOnly`/`SameSite=Strict`). | Capacidad no medida al planificar (Sprint 1); tarjetas de Jira creadas tarde (Sprints 3 y 4); SUS sin usuarios de la empresa; destino de despliegue decidido tarde; sin protección de `main` ni revisión por pares. | Despliegue automático por SSH con `DEPLOY_SSH_KEY` (acción 2, hecha); grupos de concurrencia separados en CI para que el despliegue no se cancele; Playwright en verde en Chromium, Firefox y WebKit (acción 1); cabecera `Referrer-Policy` corregida en código. Siguen abiertas: SonarQube en CI, protección de `main`, SUS con DistriRápido y H4/H5/H9. |

---

## Historial de cambios

| Versión | Fecha | Autor | Cambio |
|---|---|---|---|
| 1.0.0 | 04/12/2026 | Zorrilla Apumayta, Alex Jesus | Primera emisión: capturas de Jira, Mood Chart con escala y celdas por integrante, tablero de retrospectiva del Sprint 4. |
