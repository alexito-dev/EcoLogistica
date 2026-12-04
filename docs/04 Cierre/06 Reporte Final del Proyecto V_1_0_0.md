[⬅️ Volver al README Principal](../../README.md)

# Reporte Final del Proyecto (Final Project Report)

| Proyecto | Fecha de Cierre | Versión |
|---|---|---|
| EcoLogística Huancayo — Plataforma de optimización de rutas sostenibles de última milla (DistriRápido S.A.C.) | 04/12/2026 | 1.0.0 |

---

## 1. Descripción General del Proyecto

Según el [Acta de constitución](../01%20Inicio/02.%20Acta%20de%20constituci%C3%B3n%20V_1_0_0.md) (emitida el 27/08/2026), el objetivo era desarrollar un **Producto Mínimo Viable** web que optimizara las rutas de reparto de última milla de DistriRápido S.A.C. en Huancayo, reduciendo de forma verificable la distancia, el consumo de combustible, las emisiones de CO₂ y el incumplimiento de ventanas horarias. El plazo era de 14 semanas de desarrollo más 1 de cierre (24/08–04/12/2026). El presupuesto detallado era de S/ 48,695 más una reserva de S/ 5,843.40, dentro del techo de S/ 500,000 del Acta.

**Producto entregado.** Aplicación React + FastAPI + PostgreSQL/PostGIS publicada en **https://ecologistica.arno.services** con HTTPS. Permite:

- Entrar con contraseña y código TOTP, con cinco roles.
- Registrar e importar pedidos.
- Mantener la flota y su disponibilidad diaria.
- Generar rutas por capacidad, ventana horaria y CO₂e, verlas en un mapa y guardarlas.
- Asignar conductor; el conductor sigue su ruta en «Mi ruta» y registra entregas e incidencias.
- Reprogramar y reoptimizar lo pendiente.
- Comparar los indicadores estimados con los **resultados observados**.

Cada cambio pasa por GitHub Actions: estilo, pruebas, E2E en tres navegadores, despliegue y monitoreo. El equipo trabajó con **enfoque híbrido**: hitos y presupuesto predictivos del Acta, ejecutados en cuatro sprints Scrum.

## 2. Resumen de Desempeño

### 2.1 Alcance (Predictivo y Adaptativo)

**Objetivos y criterios de éxito:**

- OA-01: ≥ 70 % de los RF (100 % de RF-01 a RF-07).
- OA-02: 5 de 5 áreas de gestión documentadas.
- OA-03: 4 de 4 documentos técnicos.
- OA-04: etiqueta `v1.0.0`.
- Criterios de aceptación por sprint del [Plan funcional](../02%20Planificaci%C3%B3n/05%20Plan%20funcional%20de%20sprints%20V_1_17_0.md).

**Evidencia de cumplimiento:**

- *Predictivo:*
  - 15 de 24 puntos de RF (62,5 %): 10 cumplidos, 10 parciales y 4 diferidos.
  - RF-01 a RF-07 al 70,6 %.
  - Documentación de Inicio (13), Planificación (5), Implementación (4 sprints e Inspección 4) y Cierre (7).
  - `v1.0.0` publicada el 04/12.
- *Adaptativo:* los criterios de demostración de cada sprint se cumplieron:
  - Sprint 2: 5 de 5 criterios E2E de flota (09/10).
  - Sprint 3: 5 de 5 criterios de rutas (30/10).
  - Sprint 4: flujo de Conducción de punta a punta, con evidencia en [capturas](../03%20Implementaci%C3%B3n/Sprint%2004/evidencias/).

**Variaciones, causas y su impacto:**

- OA-01 queda 7,5 puntos por debajo en el total y 29,4 puntos en RF-01 a RF-07.
- OA-03 se cumple parcialmente: la API está documentada con OpenAPI/Swagger y el README trae la guía de instalación y despliegue, pero no hay manuales de usuario ni de administrador separados.
- Causas: arranque tardío del código, cambio de stack y capacidad a tiempo parcial no medida.
- Impacto: cuatro requisitos y el motor metaheurístico pasan a una fase posterior. El flujo operativo principal está completo.

### 2.2 Calidad

**Requisitos y criterios de aceptación:**

- RNF-01: ≤ 45 s con 150 pedidos.
- Cobertura ≥ 90 % en CI.
- WCAG 2.2 AA y OWASP Top 10:2025 sin vulnerabilidades críticas.
- SUS ≥ 68, Lighthouse ≥ 90 y disponibilidad ≥ 99 %.

**Resultados de verificación y validación:**

| Verificación | Resultado |
|---|---|
| Motor de rutas | 150 pedidos y 12 vehículos en **1,13 s** |
| Cobertura en CI | **95,14 %** |
| Playwright en CI | Chromium 24/24, Firefox 14/14 y WebKit 14/14 |
| Pruebas al cierre (04/12) | Backend 231 aprobadas (9 de PostgreSQL solo en CI); frontend 134/134 |
| Accesibilidad | WCAG 45/45 criterios por prueba automática |
| Seguridad | OWASP sin vulnerabilidades críticas; cabeceras de seguridad probadas; TOTP cifrado en reposo |
| Rendimiento | Lighthouse móvil 100; carga inicial −96,5 % (1,21 MB → 0,04 MB) |
| Disponibilidad en producción | 30/30 sondas (p95 279 ms) el 20/11 y **30/30** ejecuciones del monitoreo entre el 20/11 y el 04/12 |

*Validación:* SUS **77,5 (grado B+)** con 5 voluntarios.

**Requisitos eximidos o variaciones:**

- Eximidos en este proyecto: RF-04.2 (advertencias de tráfico), RF-06.1 (PDF), RF-09.1 (preferencias del cliente) y RF-10.1 (compensación de CO₂).
- Variaciones:
  - Motor heurístico en lugar del VRPTW metaheurístico (EN-001).
  - SonarQube vigente sin ejecutar; el último *Quality Gate* PASSED es del commit `9b31dd0`.
  - Validación SUS sin personal de la empresa.
  - Los objetivos OQ-01 a OQ-03 (reducción real de distancia, CO₂ y tardanzas) solo se miden con datos sintéticos. Hace falta operar con datos reales de DistriRápido para confirmarlos.

### 2.3 Cronograma

| Hito / Entrega | Enfoque | Fecha Planificada | Fecha Real | Variación / Impacto |
|---|---|---|---|---|
| H-00 Constitución del proyecto | Predictivo | 27/08/2026 | 28/08/2026 (Acta publicada en el repositorio) | +1 día; sin impacto |
| H-01 Descubrimiento (requisitos, BD, diseño) | Predictivo | 11/09/2026 | 11/09/2026 (requisitos, base de datos y riesgos publicados) | 0 días |
| Sprint 1: MFA, roles y pedidos | Adaptativo | 28/09/2026 | 09/10/2026 (0/2 historias al corte del 28/09) | +11 días; obligó a replanificar el 09/10 |
| H-02 / Sprint 2: núcleo operativo (flota) | Adaptativo | 09/10/2026 | 09/10/2026 | 0 días para la flota; el motor de rutas se movió a H-03 |
| H-03 / Sprint 3: rutas, mapa e indicadores | Adaptativo | 06/11/2026 | 30/10/2026 (rutas); 20/11/2026 (indicadores observados) | Rutas −7 días; indicadores observados +14 días; PDF y tráfico diferidos |
| H-04 / Sprint 4: PMV liberado y `v1.0.0` | Adaptativo | 27/11/2026 | Producto publicado el 20/11/2026; `v1.0.0` el 04/12/2026 | Producto −7 días; etiqueta +7 días |
| H-05 Cierre: informes, video y sustentación | Predictivo | 04/12/2026 | 04/12/2026 | 0 días |

### 2.4 Costo

**Presupuesto aprobado (y rango de tolerancia):**

- BAC: S/ 48,695.00.
- Reserva de contingencia: S/ 5,843.40 (12 %), para un total de S/ 54,538.40.
- Tolerancia del Acta: \|CV\| ≤ 5 %. Una desviación mayor al 10 % por categoría exige análisis y decisión del Director.

**Costo final real del proyecto:** **S/ 39,600.00**.

- 900 h de dedicación declarada (12 h por semana × 5 personas × 15 semanas, por tarifa de rol). No hubo hoja de horas.
- S/ 0 en licencias e infraestructura (planes gratuitos, sin desembolsos).
- Reserva sin usar.

**Análisis de variaciones e impacto:**

- EV = S/ 31,757.38; CV = −S/ 7,842.62; CPI = 0,80; SPI = 0,65.
- El proyecto cierra **por debajo del presupuesto en efectivo** (S/ 9,095 menos que el BAC), pero con un rendimiento de S/ 0,80 por sol: terminar todo el alcance costaría S/ 60,720.44 (EAC = BAC / CPI).
- Tanto la diferencia como el ahorro vienen de entregar menos alcance del previsto.
- Detalle en el [EVM](03%20Reporte%20de%20An%C3%A1lisis%20de%20Valor%20Ganado%20-%20EVM%20V_1_0_0.md).

## 3. Resumen de Riesgos, Incidentes e Impedimentos

| ID / Descripción | Tipo (Riesgo/Incidente/Impedimento) | Impacto Real | Respuesta Aplicada |
|---|---|---|---|
| IMP-007 · Sin código base ejecutable y cambio tardío de stack | Impedimento | Sprint 1 con velocidad 0; SPI de 0,12 en la semana 4 | Stack definido (React + FastAPI + PostGIS); replanificación funcional del 09/10 |
| IMP-006 · Dependencia mal secuenciada entre reenrutamiento y generación de rutas | Impedimento | ECO-15 se movió del Sprint 1 al Sprint 4 | Reordenar el backlog: primero generar rutas, después reenrutar |
| IMP-008 / IMP-001 · Backlog de Jira incompleto e historias duplicadas | Impedimento | Sin velocidad confiable en los Sprints 3 y 4 | Depuración del 18/09; regularización administrativa del 30/10 |
| RSK-02 · Motor fuera de 45 s con 150 pedidos | Riesgo (alto) | No ocurrió: 1,13 s | Benchmark automático en cada cambio (`tests.yml`) |
| RSK-04 · Cambios de requisitos afectan alcance y fechas | Riesgo materializado | Cuatro RF diferidos y EN-001 a la siguiente fase | Control de cambios y diferimiento formal para proteger H-05 |
| RSK-06 · Exposición de datos o credenciales | Riesgo | No ocurrió | Datos sintéticos, secretos fuera de Git, TOTP cifrado, revisión OWASP y cabeceras probadas |
| RSK-07 · Defectos al integrar frontend y backend | Riesgo materializado (bajo) | Fallos que solo aparecían en CI (Firefox/WebKit, ventana horaria de Lima en PostgreSQL) | Corregidos en `5f750bf` y `8728dad`; E2E en tres navegadores en cada cambio |
| I-C1 · Mapa sin teselas en producción (HTTP 403 por `Referrer-Policy`) | Incidente | Mapa en blanco en Rutas y Seguimiento en producción | Cabecera `strict-origin-when-cross-origin` en el código, con prueba |
| I-S4 · Despliegue cancelado por grupos de concurrencia compartidos (ejecuciones #1 a #3) | Incidente | Tres despliegues cancelados el 20/11 | Grupos separados por flujo e invocador; despliegue en verde (ejecución 44801316571) |

## 4. Evaluación del Éxito y Cierre

**Satisfacción de los interesados (stakeholders):**

- Usuarios: SUS **77,5 / 100 (grado B+)** con 5 voluntarios que hicieron 6 tareas del flujo real ([informe](../03%20Implementaci%C3%B3n/Sprint%2004/04%20Usabilidad%20V_1_0_0.md)). Supera el umbral de 68.
- Evaluación heurística de Nielsen: sin hallazgos críticos abiertos; H4, H5 y H9 quedan en el backlog.
- Patrocinador: la satisfacción se mide en la sustentación del 04/12/2026, con la demostración en vivo del flujo completo. El SUS con personal de DistriRápido sigue pendiente.

**Satisfacción y reconocimiento del equipo:**

- Las retrospectivas registran una mejora de la dinámica del Sprint 1 al Sprint 4: de compromisos sin código base a cuatro capas de verificación automática.
- Contribución visible en el historial de Git de todos los integrantes, con roles definidos en el [README](../../README.md#4-equipo-de-trabajo-y-responsabilidades).
- El estado de ánimo por sprint se registra en el Mood Chart de los [Radiadores](05%20Radiadores%20de%20Informaci%C3%B3n%20V_1_0_0.md#4-mood-chart-estado-de-ánimo-del-equipo), con la valoración que cada integrante entregó el 30/11/2026 y que el director consolidó.

**Transición operativa y cierre administrativo:**

- *Operación:* aplicación en producción con despliegue automático desde `main`, monitoreo de `/health` cada 6 horas y guía de instalación, ejecución y despliegue (VPS con Docker o Render) en el [README, sección 8](../../README.md#8-guía-de-instalación-y-ejecución-local).
- *Traspaso:* código, migraciones, especificaciones OpenSpec, workflows y este backlog priorizado. Contenido del backlog:
  - RF-04.2, RF-06.1, RF-09.1 y RF-10.1.
  - EN-001 VRPTW.
  - H4, H5 y H9.
  - SUS con usuarios de la empresa.
  - SonarQube en CI y protección de `main`.
- *Administrativo:*
  - Sprints de Jira cerrados.
  - Etiqueta `v1.0.0`.
  - Siete documentos de cierre y video del proyecto en `docs/05 Video proyecto`.
  - El acta de cierre se firma tras la sustentación.

---

## Historial de cambios

| Versión | Fecha | Autor | Cambio |
|---|---|---|---|
| 1.0.0 | 04/12/2026 | Zorrilla Apumayta, Alex Jesus | Primera emisión del reporte final. |
