[⬅️ Volver al README Principal](../../README.md)

# Radiadores de Información (Information Radiators)

| Proyecto | Marco Ágil Utilizado | Versión |
|---|---|---|
| EcoLogística Huancayo (DistriRápido S.A.C.) | Scrum híbrido: 4 sprints (ECO Sprint 1, 2 y 3 en Jira, más el Sprint 4 de cierre técnico) dentro de un cronograma predictivo de hitos (Acta). Tablero Jira del proyecto `ECO` y ramas cortas `sprint-N/*` en GitHub. | 1.0.0 |

Los gráficos 1 a 3 son capturas del tablero Jira del proyecto (`continental-team-ecologistica.atlassian.net`, tablero «ECO board»), tomadas el 04/12/2026. En Jira existen tres sprints oficiales (ids 36, 37 y 38) y un duplicado accidental (id 3). El Sprint 4 técnico no se registró en Jira.

---

## 1. Burndown Chart (Trabajo Restante)

![Burndown Chart](evidencias/radiador-01-burndown.jpg)

*Captura: Jira → Informes → Gráfica de trabajo pendiente en el sprint, ECO Sprint 2 (29/09–12/10/2026), estimación en puntos de historia.*

**Análisis de velocidad y tasa de finalización:**

- **La línea de trabajo restante no sigue a la ideal.** El sprint empezó con 0 puntos cargados. El 09/10, con el rebase funcional, el registro de cambios de alcance de la misma página muestra tarjetas que entraron y salieron del sprint ese día (ECO-9 con 5 puntos y ECO-20): la línea roja sube y vuelve a 0 en vertical.
- Al cierre, el sprint contiene ECO-12 y ECO-19 en `Listo` (5 + 5 = 10 puntos, consultado en Jira el 04/12). Se cumplió lo comprometido, pero Jira no registró el avance día a día y la tasa de finalización real no se puede leer en este radiador.
- **Velocidad medible:** 0 puntos en el Sprint 1 (corte del 28/09) y 10 puntos en el Sprint 2. El Sprint 3 duró 10 minutos en Jira (30/10, 14:59–15:09), así que su burndown no informa sobre el ritmo.
- **Lección:** un burndown solo radia si las tarjetas están estimadas y se mueven el día en que cambia el trabajo ([lecciones aprendidas](07%20Reporte%20Final%20de%20Lecciones%20Aprendidas%20V_1_0_0.md)).

## 2. Burnup Chart (Trabajo Completado y Cambios de Alcance)

![Burnup Chart](evidencias/radiador-02-burnup.jpg)

*Captura: Jira → Informes → Informe de trabajo completado, ECO Sprint 3 (30/10–13/11/2026).*

**Análisis de crecimiento de alcance vs. trabajo aceptado:**

- **Alcance (rojo):** el sprint inició el 30/10 a las 14:59 con 10 puntos (ECO-14, ECO-17, ECO-22, ECO-23 y ECO-24). A las 15:04 se retiraron ECO-14 (KPI reales) y ECO-24 (WCAG), y el alcance **bajó de 10 a 5 puntos**. Fue una reducción de alcance, no un crecimiento.
- **Trabajo completado (verde):** subió a 5 puntos el mismo día, cuando se aceptaron ECO-22, ECO-23, ECO-17 y ECO-25. Se completó el 100 % del alcance reducido.
- **Directriz (gris):** proyecta 5 puntos al 13/11, pero el sprint se cerró el 30/10. La regularización administrativa (sprint creado, iniciado y cerrado el mismo día) hace que el burnup muestre la aceptación y no la ejecución técnica, que ocurrió entre el 09/10 y el 30/10.
- Lo retirado (ECO-14 y ECO-24) se completó en el Sprint 4, como muestran el [flujo acumulado de requisitos](04%20Tableros%20de%20Control%20-%20H%C3%ADbridos%20V_1_0_0.md#32-flujo-acumulado--áreas-apiladas) y la [Revisión del Sprint 4](../03%20Implementaci%C3%B3n/Sprint%2004/01%20Revisi%C3%B3n%20del%20Sprint%20V_1_0_0.md).

## 3. Task Board / Tablero Kanban

![Task Board](evidencias/radiador-03-kanban.jpg)

*Captura: Jira → Backlog del tablero ECO al 04/12/2026. El tablero no muestra columnas porque no hay sprint activo; el backlog lista el estado de cada tarjeta.*

**Análisis de flujo y cuellos de botella identificados:**

1. **El tablero quedó desfasado del código.** De 10 actividades del backlog, 5 figuran en `Por hacer`: ECO-15, ECO-18, ECO-21, ECO-26 y ECO-27. Otras 3 están en `En curso` (ECO-13, ECO-14 y ECO-24) y 2 en `En revisión / QA` (ECO-11 y ECO-28). Sin embargo, reenrutamiento (ECO-15), importación CSV (ECO-18), persistencia en PostgreSQL (ECO-21), visor de Conducción (ECO-13), KPI observados (ECO-14 y ECO-26), WCAG 45/45 (ECO-24) y Playwright con despliegue continuo (ECO-27) ya están implementados y probados en el repositorio desde el 20/11. **El cuello de botella principal fue la actualización del propio tablero:** el trabajo avanzó en GitHub sin mover las tarjetas, y el radiador dejó de reflejar el flujo real.
2. **Cola en revisión:** ECO-11 (geocodificación) y ECO-28 (cobertura SonarQube) esperan en `En revisión / QA`. Calidad y operaciones dependía de una sola persona, y la puerta de SonarQube en CI no se activó.
3. **Trabajo sin estimar:** 6 de las 10 tarjetas no tienen puntos («-»), así que el backlog no permite proyectar la velocidad del alcance restante.

**Acción adoptada:** las tarjetas implementadas se pasan a `Listo` con el enlace a su commit. En la fase siguiente, ninguna rama `sprint-N/*` se abre sin su tarjeta en `En curso`, y el trabajo en curso se limita a 2 tarjetas por persona.

## 4. Mood Chart (Estado de Ánimo del Equipo)

Escala: 5 = 😀 muy bien · 4 = 🙂 bien · 3 = 😐 normal · 2 = 🙁 mal · 1 = 😞 muy mal.

| Integrante / Rol | Sprint 1 | Sprint 2 | Sprint 3 | Sprint Final |
|---|:---:|:---:|:---:|:---:|
| Zorrilla Apumayta, Alex Jesus (Director del proyecto) | 4 🙂 | 3 😐 | 3 😐 | 5 😀 |
| Anco Porras, Jhean Pier Julio (Arquitecto / servicios API) | 3 😐 | 3 😐 | 4 🙂 | 4 🙂 |
| Hilario Talavera, Alexander Daniel (Optimización) | 4 🙂 | 2 🙁 | 4 🙂 | 5 😀 |
| Vera Zea, Jhoanna Hade (Interfaz / experiencia de usuario) | 4 🙂 | 4 🙂 | 3 😐 | 5 😀 |
| Isidro Casio, Jose Luis (Calidad / operaciones) | 3 😐 | 4 🙂 | 4 🙂 | 4 🙂 |
| **Promedio del equipo** | **3,6** | **3,2** | **3,6** | **4,6** |

**Origen de los datos:** cada integrante entregó su propia valoración de los cuatro sprints el 30/11/2026, y el director del proyecto las consolidó en esta tabla. Es una valoración retrospectiva hecha al cierre, no un registro tomado al final de cada sprint.

**Comentarios individuales:**

- **Zorrilla:** la coordinación del equipo y el cumplimiento de los plazos generaron cierta presión, pero quedó satisfecho con el resultado final.
- **Anco:** tuvo dificultades con la integración de los servicios API, pero logró resolverlas durante los últimos sprints.
- **Hilario:** la optimización de rutas fue un desafío, aunque los resultados obtenidos lo motivaron a seguir mejorando.
- **Vera:** los cambios en la interfaz generaron trabajo adicional, pero está satisfecha con el diseño final del aplicativo.
- **Isidro:** la detección de errores y las pruebas finales aumentaron la carga de trabajo, pero permitieron mejorar la calidad del sistema.

**Interpretación del clima laboral:** el ánimo arranca en un nivel normal-alto (3,6) y baja en el Sprint 2 (3,2). El punto más bajo de todo el registro es Optimización (2) en ese sprint, cuando el motor de rutas seguía sin construirse y hubo que replantear el alcance el 09/10. En el Sprint 3 vuelve a 3,6 con la entrega de rutas y mapa, aunque Interfaz y Dirección bajan a 3 por los cambios de pantalla y la regularización administrativa de Jira. En el cierre llega al valor más alto (4,6), con el producto publicado, el despliegue automático y las pruebas en verde. La tendencia coincide con la del EVM: el desempeño (CSI de 0,37 → 0,51 → 0,66) y el ánimo mejoran a medida que el trabajo se vuelve visible y verificable. Para la fase siguiente, el ánimo se registra por persona al cierre de cada sprint y no de forma retrospectiva.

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
| 1.0.0 | 04/12/2026 | Zorrilla Apumayta, Alex Jesus | Primera emisión: capturas reales de Jira (burndown del Sprint 2, burnup del Sprint 3 y backlog), Mood Chart con las valoraciones que cada integrante entregó el 30/11/2026, tablero de retrospectiva del Sprint 4. |
