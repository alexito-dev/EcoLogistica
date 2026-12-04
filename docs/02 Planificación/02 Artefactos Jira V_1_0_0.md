# 02. Artefactos Jira

[← Volver al README Principal](../../README.md)

## Cierre administrativo verificado de los tres sprints — 30/10/2026

Como equipo, confirmamos el siguiente **estado final** del tablero **ECO board (id 2)**. Esta sección posterior **prevalece sobre las capturas de estado anteriores** que todavía pueden describir Sprint 3 como futuro o activo, o ECO-14/ECO-24 dentro de su alcance provisional.

| Sprint | ID | Estado definitivo | Entregables y métricas |
|---|---:|---|---|
| Sprint 1 oficial | 36 | Cerrado el 09/10/2026 | Línea base MFA/roles/pedidos persistentes; compromiso original y velocidad del corte 28/09 preservados |
| Sprint 2 | 37 | Cerrado el 30/10/2026 a las 14:58:02 (Lima) | ECO-12 y ECO-19 Listo, **2/2 y 10/10 puntos** |
| Sprint 3 | 38 | Cerrado el 30/10/2026 a las 15:09:55 (Lima) | ECO-22, ECO-23, ECO-17 y ECO-25 Listo, **4/4 elementos**; no se imputan puntos inexistentes |

El periodo técnico del incremento Sprint 3 corresponde a los documentos del 09/10–30/10. La creación/inicio/cierre de su registro en Jira se efectuó **el propio 30/10** para regularizar el seguimiento, con autorización. La fecha administrativa prevista inicialmente para el 13/11 quedó sustituida en la práctica por un cierre anticipado; mantenemos ambos datos en el historial y no inventamos eventos Scrum.

Dejamos **fuera del Sprint 3** el trabajo no ejecutado: ECO-14 (KPIs observados), ECO-24 (completar WCAG), ECO-13 (Conducción), ECO-21 (PostgreSQL/TOTP), ECO-26 (mediciones reales) y ECO-27 (Playwright/CD). No los marcamos como Listo. [Acta de cierre y evidencia](../03%20Implementaci%C3%B3n/20261030%20Acta%20consolidada%20de%20cierre%20Sprints%2001-03.md).

---

## Conciliación final de alcance del Sprint 3 — 30/10/2026

Como equipo, completamos la conciliación del **incremento efectivamente implementado** a la fecha de corte y separamos las obligaciones de producto que requieren funcionalidades posteriores. Esta delimitación no convierte resultados sintéticos en resultados observados ni modifica los datos históricos de Jira.

| Trabajo | Alcance que sí corresponde al Sprint 3 | Estado de cierre técnico | Obligación posterior |
|---|---|---|---|
| [ECO-22](https://continental-team-ecologistica.atlassian.net/browse/ECO-22) | Generar propuesta por fecha, mostrar paradas/vehículos/carga, guardar en JSON y recuperar después de reiniciar | Implementado y probado; aceptar selección automática por fecha | Selección manual opcional de subconjuntos y persistencia transaccional: evaluar siguiente versión y ECO-21 |
| [ECO-23](https://continental-team-ecologistica.atlassian.net/browse/ECO-23) | Benchmark sintético ≤45 s con salida de error al incumplir, incluido en CI | Implementado y automatizado | Ensayos con volúmenes/datos reales cuando existan |
| [ECO-17](https://continental-team-ecologistica.atlassian.net/browse/ECO-17) | CI de pruebas, migraciones e integración PostGIS; OpenSpec; contrato OpenAPI y verificación de acceso | Implementado, sujeto a ejecución final de CI | [ECO-27](https://continental-team-ecologistica.atlassian.net/browse/ECO-27): Playwright, CD y controles de ramas |
| [ECO-25](https://continental-team-ecologistica.atlassian.net/browse/ECO-25) | Dashboard de planificación **estimada**, roles y estado sin datos | Implementado, sujeto a ejecución final de CI | [ECO-14](https://continental-team-ecologistica.atlassian.net/browse/ECO-14) y [ECO-26](https://continental-team-ecologistica.atlassian.net/browse/ECO-26): indicadores reales de entregas |
| [ECO-24](https://continental-team-ecologistica.atlassian.net/browse/ECO-24) | Auditoría WCAG y seis correcciones del Sprint 3, conservadas como trabajo concluido en los documentos técnicos | El informe registra **88,9 % (40/45)**, menor a la meta interna ≥90 % | La **verificación restante** permanece fuera del Sprint 3, abierta y sin acreditación de conformidad |
| [ECO-13](https://continental-team-ecologistica.atlassian.net/browse/ECO-13) | Mapa de rutas para Planificación adelantado durante Sprint 3 | Implementado dentro del recorrido de ECO-22 | La historia original pide visor del rol Conductor, que sigue pendiente |
| [ECO-21](https://continental-team-ecologistica.atlassian.net/browse/ECO-21) | Persistencia de rutas por fecha **en archivo local** | Mitigación válida para demo, **no** base de datos de rutas/cuentas | PostgreSQL para cuentas/rutas y cifrado TOTP en reposo |

**Regla de aceptación del cierre:** solo las tarjetas pertenecientes al incremento funcional verificable se mantienen dentro de Sprint 3. Las tareas que exigen hechos aún no implementados se conservan en el backlog con requisitos y dueños identificables, sin adjudicarles puntos históricos ni estados Listo. El cierre administrativo del Sprint 3 se registrará en Jira una vez aprobado el CI de su versión integrada.

**Nota de cronología:** el incremento se documentó entre 09/10 y 30/10; Sprint 3 (id 38) se creó e inició **administrativamente el 30/10**, no se simula una ejecución retrospectiva ni una velocity de tres semanas en ese sprint.

---

## Actualización de gestión verificada — 30/10/2026

> **Esta sección es el estado de Jira posterior al corte histórico del 09/10.** Conservamos los números y las fechas de los registros anteriores; no modificamos retrospectivamente el cumplimiento del Sprint 1 ni simulamos un Sprint Planning que no consta.

Como equipo, reconciliamos el tablero [ECO board](https://continental-team-ecologistica.atlassian.net/jira/software/projects/ECO/boards/2/backlog) (id 2) con [GitHub](https://github.com/alexito-dev/EcoLogistica), rama `main`. El [PR #3](https://github.com/alexito-dev/EcoLogistica/pull/3) quedó fusionado el **30/10/2026** (commit `3375602`), y el [pipeline sobre main](https://github.com/alexito-dev/EcoLogistica/actions/runs/41117477415) aprobó las comprobaciones de backend, frontend, OpenSpec, migraciones e integración PostGIS. Estas pruebas **no cubren** toda la aceptación funcional, el despliegue continuo, la seguridad en producción ni la conformidad WCAG.

### Actuación administrativa autorizada — 30/10/2026

Con autorización expresa del usuario, **cerramos ECO Sprint 2 (id 37)** en Jira el 30/10/2026 a las 19:58:02 UTC (14:58:02 en Lima), preservando su fecha original de fin 12/10. **Iniciamos ECO Sprint 3 (id 38)** con fecha 30/10/2026 14:59 (Lima) y cierre previsto para el 13/11/2026 14:59 (Lima). Esta ventana de dos semanas se usó exclusivamente para la **regularización administrativa** y no pretende presentar trabajo anterior como realizado entre esas fechas. El sprint tiene cinco incidencias: ECO-22, ECO-23 y ECO-17 en revisión/QA; ECO-14 y ECO-24 en curso. Ninguna consta como Listo al inicio. Conservamos pruebas, actas, estimaciones y fechas históricas.

### Sprints registrados

| Sprint Jira | ID | Estado verificado | Criterio de interpretación |
|---|---:|---|---|
| ECO Sprint 1 (duplicado) | 3 | Cerrado | Entrada histórica accidental, no usar como Sprint 1 oficial |
| ECO Sprint 1 | 36 | Cerrado (09/10) | Conservar compromiso y velocidad del corte 28/09; los habilitadores posteriores ECO-16 y ECO-20 quedan fuera del sprint |
| ECO Sprint 2 | 37 | **Cerrado administrativamente el 30/10/2026 a las 14:58:02 (Lima)**; 2/2 historias en Listo, 10 puntos | Conservamos las fechas originales (29/09–12/10) y la aprobación funcional del 09/10; el cierre fue posterior al periodo del sprint |
| ECO Sprint 3 | 38 | **Activo** desde el 30/10/2026, hasta el 13/11/2026 | Periodo **administrativo nuevo** de regularización (30/10–13/11), distinto del incremento técnico previamente documentado (09/10–30/10); no reconstruimos velocidad histórica |

### Matriz de control Jira–código

| Elemento | Estado en Jira tras conciliación | Sprint real / destino | Evidencia y condición abierta |
|---|---|---|---|
| ECO-9 · Pedidos | Listo | Sprint 1 cerrado | Historia con trazabilidad histórica; no atribuir nuevos puntos |
| ECO-16 · PostGIS pedidos | Listo | Línea base Sprint 1, fuera de histórico | Migraciones y pruebas de persistencia real en CI |
| ECO-20 · MFA/RBAC | Listo | Línea base Sprint 1, fuera de histórico | MFA/TOTP y permisos verificados; secretos JSON pendientes en ECO-21 |
| ECO-11 · Consultar destinos | En revisión / QA | Backlog por rebase Sprint 1 | Coordenadas manuales disponibles; aclarar geocodificación automática y E2E de corrección |
| ECO-12 / ECO-19 · Flota | Listo / Listo | Sprint 2 (id 37) | Cinco criterios E2E reportados, PostGIS comprobado |
| ECO-22 · Rutas guardadas | En revisión / QA | Sprint 3 (id 38) | Rutas por fecha, archivo local; resolver la selección manual de pedidos del criterio |
| ECO-23 · Benchmark | En revisión / QA | Sprint 3 (id 38) | 150 pedidos / 12 vehículos en 1,13 s según evidencia sintética; falta benchmark continuo trazable |
| ECO-14 · Indicadores | En curso | Sprint 3 (id 38) | CO₂e y puntualidad estimados; faltan datos de entregas reales y aceptación del estado vacío |
| ECO-17 · CI/OpenAPI | En revisión / QA | Sprint 3 (id 38) | CI y PostGIS correctos; Playwright, contratos y revisión de ramas pendientes |
| ECO-24 · WCAG | En curso | Sprint 3 (id 38) | Auditoría 88,9 % frente a 90 % interno, aún sin cierre |
| ECO-13 · Mapa para repartidor | En curso | Backlog posterior (Sprint 4 candidato) | Mapa de Planificación adelantado en Sprint 3; Conducción sin vista autorizada |
| ECO-15 · Reenrutamiento | Por hacer | Histórico Sprint 1, replanificar posteriormente | No mover retroactivamente; sin implementación |
| ECO-18 · Importación | Por hacer | Backlog sin compromiso | No declarar terminada sin implementación |
| ECO-21 · Persistencia cuentas/rutas | Por hacer | Backlog prioritario del Sprint 4 | Migrar JSON a PostgreSQL y cifrar TOTP |

**Duplicidad detectada:** ECO-7 reproduce el alcance de ECO-6. Conservamos ECO-7 con señalización de duplicidad y usamos ECO-6 como referencia canónica; no eliminamos la épica ni alteramos la historia de ECO-15.

### Responsabilidad funcional alineada al equipo

Como equipo, usamos la matriz de responsabilidades vigente, no un reparto arbitrario: **Alexander Hilario** lleva optimización (ECO-3, ECO-22 y ECO-23), **Hade Vera** interfaz/cartografía y accesibilidad (ECO-4 y ECO-24), y **Jose Luis Isidro Casio** calidad/CI (ECO-17). Conservamos los responsables de pedidos, flota y restantes historias cuando no hay evidencia suficiente para modificarlos. La asignación indica responsabilidad operativa propuesta; todavía no acredita capacidad disponible ni aceptación del compromiso.

### Reglas para conservar la calidad de Jira

1. Actualizamos estados sobre criterios verificables: `En revisión / QA` no equivale a aceptación y `Listo` exige evidencia vinculada.
2. Vinculamos código, pruebas, commit, CI, documento y decisión de revisión. No creamos versiones de entrega publicadas antes de la decisión del equipo.
3. Distinguimos estimaciones de métricas reales: la distancia usa aproximaciones y los indicadores calculan un escenario, no la reducción observada en DistriRápido.
4. La autorización del usuario permitió cerrar Sprint 2 e iniciar Sprint 3 el 30/10/2026. Para cerrar Sprint 3 y aceptar historias todavía requerimos las verificaciones y decisiones correspondientes; no anticipamos resultados.
5. No asignamos puntos nuevos. Ajustamos los responsables de ECO-17, ECO-22, ECO-23, ECO-24 y las épicas ECO-3 y ECO-4 siguiendo la matriz de responsabilidades registrada en README; el equipo deberá confirmar carga y disponibilidad en Planning. Las historias creadas a posteriori no computan como velocidad original.

[Consulta del Sprint 3 en Jira](https://continental-team-ecologistica.atlassian.net/jira/software/projects/ECO/boards/2/backlog) · [Plan funcional vigente](05%20Plan%20funcional%20de%20sprints%20V_1_17_0.md) · [Revisión del Sprint 3](../03%20Implementaci%C3%B3n/Sprint%2003/01%20Revisi%C3%B3n%20del%20Sprint%20V_1_0_0.md)

---

## Metadatos

| Campo | Valor |
|---|---|
| Proyecto | EcoLogística Huancayo |
| Herramienta | Atlassian Jira Software — Scrum |
| Versión del entregable | 1.14.0 (sin versión de entrega creada en Jira al 09/10/2026) |
| Fecha de actualización | 09 de octubre de 2026, tras la confirmación de aprobación |
| Responsable de configuración | Isidro Casio, Jose Luis |
| Clave del proyecto en Jira | `ECO` |
| Estado observado | Jira contiene 8 épicas, 9 historias y 3 tareas. `ECO board` (id. 2) tiene el Sprint 1 oficial cerrado, un sprint inicial renombrado como duplicado y el Sprint 2 activo (id. 37); no hay versión de entrega. Las metas se alinearon al rebase funcional; Sprint 2 contiene las dos historias de flota en `Listo`. |

## 1. Configuración observada en Jira al 09/10/2026

| Elemento | Configuración |
|---|---|
| Proyecto / tablero | `EcoLogística Huancayo` / `ECO board` (id. 2; tablero administrado por el equipo) |
| Jerarquía | Epic → Story / Task → Sub-task; Bug para incidencias |
| Columnas del tablero | 4: `Por hacer` → `Por hacer` (nueva); `En curso` → `En curso` (en curso); `En revisión / QA` → `En revisión / QA` (en curso); `Listo` → `Listo` (completada). La antigua columna `Done`/estado `Finalizada` se retiró; no había incidencias en ese estado. La lectura viva de `getJiraBoardConfig` confirma el orden y el mapeo. |
| Versiones de entrega | Ninguna: `getJiraProjectVersions` devolvió 0 versiones para `ECO` en la verificación viva del 09/10/2026. |
| Sprints | Sprint id. 3, cerrado y renombrado `ECO Sprint 1 (duplicado)`; Sprint 1 oficial id. 36, cerrado el 09/10, con fechas de trabajo 14/09–28/09; Sprint 2 id. 37, activo del 29/09 al 12/10 (hora de Lima). |
| Resultado del Sprint 1 (id. 36) | El informe histórico registra 0 de 2 al corte del 28/09. Jira conserva ese objetivo original y anota la rebase funcional del 09/10. La lectura dinámica actual del sprint cerrado muestra 1/2: ECO-9 `Listo` y ECO-15 `Por hacer`; esto no reconstruye la velocidad del corte. ECO-15 conserva su asociación histórica al sprint cerrado y queda pendiente de replanificación. ECO-16 y ECO-20 están completadas fuera del sprint, como habilitadores de la línea base funcional vigente; no se imputan al corte ni a la velocidad original. |
| Sprint 2 (id. 37) | Meta alineada el 09/10 a gestión de flota. Contiene ECO-12 / vehículos y capacidades (5 puntos) y ECO-19 / restricciones vehiculares (5 puntos), ambas `Listo`: 2/2 incidencias y 10 puntos estimados. El usuario confirmó el 09/10 que el incremento está aprobado; Jira conserva el Sprint 2 activo hasta el cierre administrativo previsto. |

La evidencia actual de sprints se consultó y regularizó en Jira el 09/10/2026. Se conservaron las fechas y la pertenencia histórica del Sprint 1; su meta distingue el compromiso original de la rebase funcional acordada ese día. El Sprint 2 se reorientó a flota: ECO-12 y ECO-19 están en `Listo` y son sus dos incidencias actuales. ECO-9 y ECO-15 mantienen su asociación histórica al Sprint 1 cerrado; ECO-16 y ECO-20 están completadas en el backlog, fuera de ese sprint. La métrica dinámica actual de Sprint 1 es 1/2, sin reconstruir la velocidad del corte del 28/09. ECO-20 continúa sin estimación ni responsable asignados. ECO-21 contiene cuentas, secretos TOTP y persistencia de rutas, sin estimación ni sprint. ECO-15 no tiene re-enrutamiento implementado y queda pendiente de replanificación posterior. La verificación de Jira confirma Sprint 2 activo, 2/2 incidencias y 10 puntos estimados; su meta registra la aprobación comunicada por el usuario el 09/10, sin acuerdos adicionales informados.

> **Rebase funcional acordado el 09/10/2026 y reflejado en Jira:** la línea base vigente conserva MFA/roles y pedidos persistentes en Sprint 1, asigna la gestión de flota a Sprint 2 y la generación/consulta de rutas a Sprint 3; los sprints posteriores mantienen su propósito. El E2E web de flota aprobó 5/5 criterios. ECO-12/HU-003 y ECO-19/HU-009 están ahora en `Listo` dentro del Sprint 2 (10 puntos combinados). Como el Sprint 1 ya estaba cerrado, ECO-16 y ECO-20 quedan completadas en el backlog, no añadidas retroactivamente a su velocidad histórica. ECO-21 conserva cuentas/TOTP/rutas pendientes; ECO-15 sigue pendiente de implementación.

## 2. Épicas y backlog priorizado

> Las claves `ECO-#` son las reales verificadas en el proyecto Jira del equipo el 11 de septiembre de 2026. La columna "En Jira" indica si el ítem ya existe como tarjeta creada o si todavía está solo en esta especificación.

| Prioridad | Tipo | ID interno | Clave Jira | Resumen | Story Points | En Jira |
|---:|---|---|---|---|---:|:---:|
| 1 | Epic | EP-01 | ECO-1 | Gestión de pedidos y ventanas horarias | — | ✅ |
| 2 | Story | HU-001 | ECO-9 | Registrar pedido con ventana horaria | 5 | ✅ |
| 3 | Story | HU-002 | ECO-11 | Consultar pedidos geocodificados | 3 | ✅ |
| 4 | Story | HU-008 | ECO-18 | Importar pedidos por plantilla | 3 | ✅ |
| 5 | Epic | EP-02 | ECO-2 | Gestión de flota y conductores | — | ✅ |
| 6 | Story | HU-003 | ECO-12 | Registrar vehículos y capacidades | 5 | ✅ |
| 7 | Story | HU-009 | ECO-19 | Parametrizar restricciones vehiculares | 5 | ✅ |
| 8 | Epic | EP-03 | ECO-3 | Motor de optimización VRPTW y Green VRP | — | ✅ |
| 9 | Story | HU-004 | — | Generar ruta VRPTW/Green VRP | 8 | ⬜ |
| 10 | Task | EN-001 | — | Benchmark del motor ≤45 s | 5 | ⬜ |
| 11 | Epic | EP-04 | ECO-4 | Visor cartográfico de rutas | — | ✅ |
| 12 | Story | HU-005 | ECO-13 | Visualizar ruta en mapa | 3 | ✅ |
| 13 | Story | HU-010 | — | Reportar y consultar estados de entrega | 5 | ⬜ |
| 14 | Epic | EP-05 | ECO-5 | Dashboard analítico y sostenibilidad | — | ✅ |
| 15 | Story | HU-007 | ECO-14 | Consultar KPIs y reducción de CO₂ | 5 | ✅ |
| 16 | Story | HU-011 | — | Comparar ruta optimizada contra línea base manual | 5 | ⬜ |
| 17 | Task | EN-003 | — | Protección de datos y auditoría | 3 | ⬜ |
| 18 | Task | EN-004 | — | Hardening OWASP Top 10 | 8 | ⬜ |
| 19 | Epic | EP-06 | ECO-6 | Re-enrutamiento dinámico | — | ✅ |
| 20 | Story | HU-006 | ECO-15 | Reenrutar ruta ante incidencia | 5 | ✅ |
| 21 | Task | EN-002 | — | Disponibilidad y recuperación del servicio | 5 | ⬜ |
| 22 | Epic | EP-07 | ECO-8 | Plataforma técnica y calidad | — | ✅ |
| 23 | Task | EN-005 | ECO-16 | Persistir pedidos y ubicaciones en PostgreSQL/PostGIS | 3 | ✅ |
| 24 | Task | EN-005 | ECO-21 | Completar EN-005 para usuarios y rutas | Sin estimar | ✅ |
| 25 | Task | EN-006 | ECO-17 | Configurar CI/CD, pruebas y documentación OpenAPI | 5 | ✅ |
| 26 | Historia técnica | RF-11.1 | ECO-20 | Autenticación MFA y autorización por rol | — | ✅ |

Jira devuelve ocho tarjetas de tipo Epic, pero `ECO-7` repite la épica de re-enrutamiento registrada como `ECO-6`. La línea base del proyecto contiene siete épicas lógicas (EP-01–EP-07); `ECO-7` no se cuenta como una épica adicional hasta que se aclare o corrija en Jira.

Los puntos de los ítems con estimación marcada corresponden a los valores consultados en Jira; EN-005 y EN-006 tienen 3 y 5 puntos. ECO-20 existe en Jira, pero no tiene estimación aprobada ni persona asignada al corte actual. Los ítems ⬜ no están creados; sus puntos son propuestas de planificación, no compromisos del equipo. La prioridad combina valor de negocio, dependencia y riesgo técnico; los criterios BDD están en [01 Transformando a ágil](01%20Transformando%20a%20%C3%A1gil%20V_1_0_0.md).

> **Resuelto el 18 de septiembre de 2026:** `ECO-18` y `ECO-19` habían sido creados como duplicados literales de `ECO-11` y `ECO-12` (mismo título y misma épica EP-01). Se renombraron en Jira a HU-008 "Importar pedidos por plantilla" y HU-009 "Parametrizar restricciones vehiculares" respectivamente, completando así los 8 épicas + 10 historias/tareas reales del backlog.
>
> **Resuelto el 02/10/2026:** `ECO-19` (HU-009, restricciones vehiculares) está asignado a `EP-02 Gestión de flota y conductores`, como `ECO-12`. La relación actual se confirmó en Jira el 09/10/2026.

## 3. Roadmap y alcance real de los sprints 1 y 2

| Sprint / periodo | Compromiso o replanificación | Resultado / estado |
|---|---|---|
| Sprint 1 — 14/09 a 28/09/2026 | Compromiso histórico: ECO-9 / HU-001 y ECO-15 / HU-006; 10 puntos. Alcance funcional vigente: MFA/roles y pedidos persistentes. | El informe del sprint registra 0 de 2 historias al corte del 28/09. Jira lo mantuvo activo hasta el 09/10; el historial de ECO-9 registra `Listo` el 02/10, `Por hacer` al cerrar el Sprint 1 y `Listo` otra vez tras añadirla al Sprint 2. La métrica dinámica actual la cuenta en ambos sprints y no equivale a la del corte original. ECO-15 está `Por hacer`. |
| Sprint 2 — 29/09 a 12/10/2026 | Meta actualizada en Jira el 09/10: administración de vehículos y disponibilidad diaria para Planificación. | Jira id. 37 permanece activo con ECO-12 y ECO-19 en `Listo` (2/2 incidencias, 10 puntos). Los cinco criterios de flota aprobaron el E2E del 09/10 y el usuario confirmó la aprobación del incremento. El sprint permanece activo hasta el cierre administrativo. |
| Sprint 3 — propuesta funcional, sin compromiso aprobado | Que Planificación asigne pedidos pendientes a vehículos elegibles y obtenga una ruta factible, guardada y consultable con sus paradas. | Flota y su persistencia ya son entrada disponible desde Sprint 2. Quedan persistencia de rutas/paradas, generación, integración y medición; falta estimar y acordar las historias antes de cargarlas como compromiso en Jira. Al 30/10/2026 existe una vista previa de rutas con mapa e indicadores; ver la [Revisión del Sprint 03](../03%20Implementaci%C3%B3n/Sprint%2003/01%20Revisi%C3%B3n%20del%20Sprint%20V_1_0_0.md). |
| Sprint 4 — propuesta, sin alcance detallado aprobado | Que Conducción consulte su ruta, marque una entrega y reporte una incidencia para revisión de Planificación. | Confirmar el flujo con el equipo. Mapa y re-enrutamiento se incorporan si hacen falta para completar la tarea. No se asignan fechas ni resultados no aprobados. |
| Cierre — semana 15 | Entrega y sustentación del PMV. | Hito planificado para la semana de cierre; sin evidencia de aceptación a la fecha de esta actualización. |
| Release `v1.0.0-MVP` | Integración y aceptación del PMV. | No existe una versión de Jira con este nombre al 09/10/2026. |

La planificación original asignaba flota y optimización a Sprint 2; una replanificación posterior priorizó HU-001 y MFA. El 09/10 se acordó la línea base vigente: Sprint 1 MFA/pedidos, Sprint 2 flota y Sprint 3 rutas. Las metas de Jira y las historias de flota se actualizaron para coincidir. El Sprint 1 conserva su corte y pertenencia histórica; los habilitadores de pedidos y MFA ya completados no se añaden a una iteración cerrada. El Sprint 3 sigue sujeto a Planning, sin inventar estimación, responsables ni compromiso.

El orden propuesto se guía por tareas completas de usuario, no por componentes técnicos sueltos. El estado comprobado y los límites del incremento del Sprint 2, más las propuestas funcionales posteriores, están detallados en [05. Plan funcional de sprints](05%20Plan%20funcional%20de%20sprints%20V_1_17_0.md).

## 4. Evidencias del proyecto Jira `ECO`

Las imágenes 01–04 son capturas históricas del 18/09/2026 y describen el estado de Jira en esa fecha. No sustituyen la consulta directa del 09/10/2026, cuyos resultados se resumen en las secciones 1 y 3.

**Evidencia 1 — Roadmap:** las 8 épicas ubicadas en la línea de tiempo, con "ECO Sprint 1" marcado en septiembre.

![Roadmap del proyecto ECO](../../assets/jira/01-roadmap.png)

**Evidencia 2 — Backlog:** ítems pendientes con Story Points y épica asignada.

![Backlog del proyecto ECO](../../assets/jira/02-backlog.png)

**Evidencia 3 — Sprint Planning:** Sprint 1 activo (14–28 sep), con su Sprint Goal real y las 2 historias cargadas (ECO-9, ECO-15 = 10 puntos).

![Sprint Planning del Sprint 1](../../assets/jira/03-sprint-planning.png)

**Evidencia 4 — Tablero Scrum:** tarjetas del Sprint 1 en la columna "Por hacer".

![Tablero Scrum del Sprint 1](../../assets/jira/04-tablero-scrum.png)

**Evidencia 5 — Versiones:** no hay versión configurada en Jira al 09/10/2026 (`getJiraProjectVersions` devolvió cero resultados). La imagen que originalmente se guardó como `05-releases.png` contiene un resumen analítico del proyecto, no la pantalla de Versiones; por ello no se presenta como evidencia de un release.

![Resumen analítico histórico del proyecto ECO](../../assets/jira/05-resumen-analitico-historico.png)

**Normalización verificada en Jira el 09/10/2026:** el flujo compartido para Historia, Tarea, Error, Subtask y Epic quedó con cuatro estados: `Por hacer`, `En curso`, `En revisión / QA` y `Listo`. Se retiró el estado duplicado `Finalizada`, que no tenía incidencias asociadas, y se eliminó la columna `Done`. `getJiraBoardConfig` confirma cuatro columnas en español, con categorías nueva, en curso, en curso y completada, respectivamente. La consulta JQL no encuentra incidencias en `Finalizada`. `getJiraProjectVersions` devuelve 0; IMP-003 permanece abierto solo por la ausencia de versión de entrega.

## 5. Checklist de configuración

- [x] Proyecto ECO, ocho épicas, nueve historias y dos tareas consultadas el 09/10/2026.
- [ ] Aclarar o corregir `ECO-7`, que duplica la tarjeta de épica `ECO-6`; conservar siete épicas lógicas EP-01–EP-07.
- [x] HU-009 / ECO-19 asociada a EP-02 y HU-003 / ECO-12 asociada a EP-02.
- [x] Resolver la duplicidad de sprints: cerrar el Sprint 1 id. 36 el 09/10 y renombrar el sprint id. 3 como duplicado.
- [x] Crear y cargar el Sprint 2 id. 37; registrar la historia técnica ECO-20 para MFA, sin inventar una estimación.
- [x] Revisar ECO-15: devolverla a `Por hacer` por falta de implementación de re-enrutamiento demostrable.
- [ ] Completar las historias y tareas ausentes: HU-004, HU-010, HU-011 y EN-001 a EN-004; confirmar prioridades y puntos con el equipo.
- [x] Corregir las categorías de `En revisión / QA` y `Finalizada`; validar los cinco estados con `getJiraBoardConfig` (09/10/2026).
- [x] Reducir y normalizar el tablero a cuatro columnas en español, retirar el estado duplicado `Finalizada` y verificar categorías y mapeos con `getJiraBoardConfig` (09/10/2026).
- [ ] Crear y documentar la versión `v1.0.0-MVP` cuando el alcance de aceptación esté acordado.
- [ ] Sustituir las capturas históricas por evidencias actuales del roadmap, backlog, sprints, tablero y versión.

## 6. Historial de cambios

| Versión | Fecha | Cambio |
|---|---|---|
| 1.0.0 | 11/09/2026 | Primera emisión del backlog y configuración de Jira. |
| 1.0.1 | 18/09/2026 | Verificación en el proyecto real, resolución de duplicados `ECO-18`/`ECO-19`, recreación del Sprint 1 y evidencias 1–4. |
| 1.1.0 | 02/10/2026 | Se documenta el cierre planificado del Sprint 1 al 28/09 y las correcciones comunicadas ese día para `ECO-19`; Jira continuaba activo al momento de esta versión. |
| 1.2.0 | 09/10/2026 | Auditoría inicial de solo lectura del tablero, sprints, estados, puntos, versiones y descripciones. |
| 1.3.0 | 09/10/2026 | Cierre administrativo del Sprint 1, identificación del duplicado, creación del Sprint 2 y ECO-20, corrección de ECO-15 y lectura posterior para verificar el estado final. |
| 1.4.0 | 09/10/2026 | Se distingue el resultado del Sprint 1 al 28/09 de la métrica dinámica actual de Jira, que cuenta ECO-9 como completada después de ese corte. |
| 1.5.0 | 09/10/2026 | Se incorpora el historial de cambios de estado de ECO-9 y la reapertura de IMP-003 tras comprobar columnas y versiones en la configuración actual de Jira. |
| 1.6.0 | 09/10/2026 | Se registra que ECO-20 sigue sin persona asignada ni estimación aprobada en Jira al corte actual. |
| 1.7.0 | 09/10/2026 | Se alinea el estado de ECO-20 sin asignación ni estimación en la planificación y el historial de impedimentos del Sprint 2. |
| 1.8.0 | 09/10/2026 | Se describe el trabajo futuro como tareas completas del sistema y se enlaza el plan funcional; Sprint 3 y 4 siguen sujetos a acuerdo del equipo. |
| 1.9.0 | 09/10/2026 | Se refleja en Jira y en este inventario la meta funcional actualizada, ECO-16 completada para pedidos y ECO-21 creada para el resto de EN-005. |
| 1.10.0 | 09/10/2026 | Se alinea la línea base documental a Sprint 1 MFA/pedidos, Sprint 2 flota y Sprint 3 rutas; se deja claro que Jira conserva sus asignaciones anteriores. |
| 1.11.0 | 09/10/2026 | Se actualiza el estado vivo del tablero: categorías de `En revisión / QA` y `Finalizada` corregidas y mapeos verificados; permanecen cinco columnas mixtas y cero versiones de entrega. |
| 1.12.0 | 09/10/2026 | Se verifica el tablero normalizado a cuatro columnas en español y el retiro de `Finalizada`; Sprint 1 dinámico 1/2, Sprint 2 activo 2/2 y cero versiones de entrega. |
| 1.13.0 | 09/10/2026 | Se actualiza la meta del Sprint 2 con la aprobación del incremento comunicada por el usuario; sigue activo hasta su cierre. |
| 1.14.0 | 30/10/2026 | Se anota el avance del Sprint 3 (vista previa de rutas, mapa e indicadores) y se enlaza su revisión. |
