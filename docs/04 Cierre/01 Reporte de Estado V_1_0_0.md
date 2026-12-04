[⬅️ Volver al README Principal](../../README.md)

# Reporte de Estado del Proyecto (Status Report)

| Campo | Valor |
|---|---|
| **Proyecto** | EcoLogística Huancayo — Plataforma de optimización de rutas sostenibles de última milla (DistriRápido S.A.C.) |
| **Fecha de corte** | 04/12/2026 (fin de la semana 15 de 15) |
| **Periodo reportado** | 21/11/2026 – 04/12/2026 (semanas 14 y 15: cierre), comparado con el corte anterior del 20/11/2026 (cierre del Sprint 4) |
| **Versión** | 1.0.0 |
| **Estado general** | 🟡 Ámbar — producto operativo y publicado; alcance ponderado 62,5 %, SPI 0,65 y CPI 0,80 ([EVM](03%20Reporte%20de%20An%C3%A1lisis%20de%20Valor%20Ganado%20-%20EVM%20V_1_0_0.md)) |

---

## 1. Información de Alcance

**Logros completados en el periodo**

- Aplicación publicada y estable en https://ecologistica.arno.services: el flujo [`monitoreo.yml`](../../.github/workflows/monitoreo.yml) ejecutó **30 sondas programadas entre el 20/11 y el 04/12, 30 en verde (100 %)**.
- El despliegue automático quedó operativo: `deploy-production.yml` publica en el VPS por SSH con el secreto `DEPLOY_SSH_KEY` (ejecución [44801316571](https://github.com/alexito-dev/EcoLogistica/actions/runs/44801316571), *success*, 20/11/2026). Era la acción 2 de la retrospectiva del Sprint 4.
- Corrección permanente del mapa en producción: la cabecera `Referrer-Policy: no-referrer` hacía que OpenStreetMap rechazara las teselas (HTTP 403). Se cambió a `strict-origin-when-cross-origin` en [`backend/src/app/main.py`](../../backend/src/app/main.py) y su prueba en [`test_cabeceras_seguridad.py`](../../backend/tests/test_cabeceras_seguridad.py).
- Revisión visual integral de la interfaz: encabezado de página plano y sin decoración, una etiqueta de contexto correcta en cada vista (la vista «Mi ruta» decía «Planificación del día»), sin degradados ni animaciones decorativas, y la hoja de estilos sin las 1 982 líneas vacías que tenía. Se verificó en escritorio, modo oscuro y móvil (375 × 812).
- Siete documentos de cierre en `docs/04 Cierre`, con su análisis EVM, tableros y radiadores.

**Cambios al alcance (adiciones, eliminaciones o modificaciones)**

- No se añadieron requisitos en el periodo.
- Se difieren formalmente a una fase posterior, sin ejecutarlos en este proyecto: RF-04.2 (advertencias de congestión), RF-06.1 (reporte PDF), RF-09.1 (preferencias del cliente) y RF-10.1 (escenario de compensación de CO₂). También el motor VRPTW completo con metaheurística (EN-001); el producto usa una heurística de inserción, vecino más cercano y 2-opt.

**Información de calidad (defectos o incidentes detectados)**

| Defecto / incidente | Severidad | Estado al 04/12 |
|---|---|---|
| Teselas del mapa con HTTP 403 en producción por `Referrer-Policy: no-referrer` | Alta (mapa en blanco en Rutas y Seguimiento) | Corregido en código y con prueba |
| La vista «Mi ruta» del conductor mostraba la etiqueta «Planificación del día» | Baja (texto) | Corregido |
| Encabezado con degradado y figura decorativa que restaba legibilidad | Baja (visual) | Corregido |
| Hallazgos heurísticos H4, H5 y H9 (revertir una entrega, asignación masiva de conductor, manual general) | Media / baja | Abiertos en el backlog ([evaluación](../03%20Implementaci%C3%B3n/Sprint%2004/09%20Evaluaci%C3%B3n%20heur%C3%ADstica%20de%20Nielsen%20V_1_0_0.md)) |

Pruebas al corte, ejecutadas el 04/12/2026: backend **231 aprobadas y 9 omitidas** (las 9 requieren PostgreSQL de pruebas y corren en CI); frontend **134 de 134** (Vitest), con compilación TypeScript y `oxlint` sin errores.

## 2. Información de Cronograma

**Actividades o hitos planificados pero no completados**

| Hito / actividad | Fecha planificada | Situación |
|---|---|---|
| H-04: etiqueta `v1.0.0` del PMV (OA-04) | 27/11/2026 | Se publica con el cierre del 04/12/2026 (7 días de atraso) |
| Repetir el SUS con personal de DistriRápido S.A.C. (acción 3, Sprint 4) | 30/11/2026 | No realizado; el SUS vigente es 77,5 con n = 5 voluntarios |
| Puerta de calidad SonarQube en CI (acción 4) | 27/11/2026 | No realizado: faltan `SONAR_TOKEN` y `SONAR_HOST_URL` |
| Protección de la rama `main` (acción 5) | 27/11/2026 | No realizado |
| Video MP4 del proyecto en `docs/05 Video proyecto` | 04/12/2026 | Guion entregado; la grabación la hace el equipo |

**Causa raíz de las desviaciones**

1. El código base empezó tarde: el Sprint 1 cerró su corte del 28/09 con 0 de 2 historias (IMP-004 e IMP-007). Ese retraso inicial nunca se recuperó del todo.
2. La capacidad de 5 personas a tiempo parcial no se midió al planificar (retrospectiva del Sprint 1), y los compromisos fueron optimistas.
3. La integración (E2E con TOTP de un solo uso y despliegue) costó más de lo estimado (retrospectiva del Sprint 4).

**Impacto en próximos hitos o en la ruta crítica**

El hito de cierre H-05 (sustentación del 04/12) se mantiene. La ruta crítica ya no tiene holgura: el alcance pendiente (34,8 % del BAC por ganar) no cabe en el calendario académico y pasa a una fase posterior.

**Acciones correctivas o preventivas planificadas**

- Publicar `v1.0.0` sobre el commit de cierre y congelar el alcance del PMV.
- Entregar al patrocinador un backlog priorizado con los cuatro RF diferidos, H4/H5/H9 y EN-001.
- Preventiva para la siguiente fase: planificar con la capacidad medida (horas reales por persona) y hacer pruebas de concepto antes de comprometer tareas de integración.

## 3. Información de Costos

**Fondos ejecutados en este periodo**

| Concepto | Planificado en el periodo (PV) | Costo real (AC) |
|---|---:|---:|
| Recursos humanos | S/ 6,042.67 | S/ 5,280.00 (120 h: 5 personas × 12 h × 2 semanas) |
| Licencias e infraestructura | S/ 450.00 | S/ 0.00 (sin desembolsos registrados) |
| **Total del periodo** | **S/ 6,492.67** | **S/ 5,280.00** |

Acumulado al 04/12: AC = **S/ 39,600.00** frente a un BAC de **S/ 48,695.00** (81,3 %).

> **Base del costo real:** el equipo no llevó hoja de horas. El AC se calcula con la **dedicación declarada por el equipo**: 12 horas semanales por integrante (supuesto SUP-08) × la tarifa de su rol en el [presupuesto](../02%20Planificaci%C3%B3n/04%20Presupuesto%20del%20proyecto%20V_1_0_0.md) (S/ 2,640 por semana). Las horas son académicas y no se facturan. Los planes de Jira, GitHub y OpenStreetMap fueron gratuitos.

**Causa raíz de la variación (mano de obra, materiales o estimaciones)**

La variación es de **valor ganado, no de gasto**. Se gastó menos de lo previsto (900 h declaradas frente a 1 024 h planificadas), pero el trabajo terminado vale menos: 15 de 24 puntos de requisitos. La estimación inicial supuso un motor metaheurístico y cuatro módulos (PDF, tráfico, compensación y preferencias) que no se construyeron.

**Impacto en el presupuesto general o reserva de contingencia**

La reserva de S/ 5,843.40 no se usó. Con el CPI actual, terminar todo el alcance costaría S/ 60,720.44 (EAC = BAC / CPI), es decir **S/ 12,025.44 sobre el BAC**. Eso supera la reserva y requeriría una nueva línea base. Sigue muy por debajo del techo de S/ 500,000 del Acta.

**Acciones correctivas o preventivas planificadas**

- No ejecutar en este proyecto el alcance diferido; presupuestarlo como una fase nueva con su propia línea base.
- Registrar las horas reales por persona y semana desde el primer día de la siguiente fase, para que el AC deje de ser una dedicación declarada.

## 4. Proyección (Look Ahead)

**Logros o entregables planificados para el próximo periodo**

1. Sustentación del 04/12/2026 (15:20–15:40) con la demostración de 10 minutos.
2. Video MP4 de unos 5 minutos en `docs/05 Video proyecto` (1 min de *elevator pitch* y 4 min de demostración).
3. Etiqueta `v1.0.0` y traspaso del backlog al patrocinador.
4. Mood Chart completado por cada integrante (sección 4 de los [Radiadores](05%20Radiadores%20de%20Informaci%C3%B3n%20V_1_0_0.md)).

**Costos planificados para el próximo periodo**

S/ 0 adicionales: el proyecto cierra en esta fecha. El VPS ya existente sigue sirviendo la aplicación sin costo registrado para el proyecto. Para la fase siguiente se estima un ETC de **S/ 21,120.44** (EAC − AC), que deberá aprobarse como nueva línea base.

## 5. Riesgos, Incidentes y Comentarios

**Nuevos riesgos identificados**

- **R-C1 — Despliegue revierte parches manuales:** cada `push` a `main` reconstruye el contenedor; un ajuste hecho solo en el servidor se pierde. *Respuesta:* todo cambio va al código, como ya se hizo con `Referrer-Policy`.
- **R-C2 — Dependencia de un VPS personal:** la publicación depende de un servidor del equipo y no de una cuenta de la empresa. *Respuesta:* documentar el traspaso (Dockerfile y `render.yaml` como alternativa) en la transición operativa.

**Nuevos incidentes (issues) surgidos**

- I-C1: mapa sin teselas en producción (HTTP 403). Cerrado; ver la sección 1.

**Comentarios relevantes**

El producto cumple el flujo de punta a punta: pedidos, flota, rutas, asignación de conductor, «Mi ruta», incidencias, reprogramación e indicadores observados. Está publicado con HTTPS, CI/CD y monitoreo. La brecha está en el alcance comprometido al inicio, no en la calidad de lo entregado.

---

## Historial de cambios

| Versión | Fecha | Autor | Cambio |
|---|---|---|---|
| 1.0.0 | 04/12/2026 | Zorrilla Apumayta, Alex Jesus | Primera emisión del reporte de estado de cierre. |
