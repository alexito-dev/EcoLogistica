[⬅️ Volver al README Principal](../../README.md)

# Reporte de Variación (Variance Report)

| Proyecto | Periodo reportado | Fecha de corte | Versión |
|---|---|---|---|
| EcoLogística Huancayo (DistriRápido S.A.C.) | 24/08/2026 – 04/12/2026 (15 semanas, acumulado) | 04/12/2026 | 1.0.0 |

Fuentes: [Acta de constitución](../01%20Inicio/02.%20Acta%20de%20constituci%C3%B3n%20V_1_0_0.md), [Presupuesto](../02%20Planificaci%C3%B3n/04%20Presupuesto%20del%20proyecto%20V_1_0_0.md), [Requisitos funcionales](../01%20Inicio/06.%20Requisitos%20funcionales%20V_1_0_0.md), revisiones y retrospectivas de los [Sprints 1 a 4](../03%20Implementaci%C3%B3n/) y el [EVM](03%20Reporte%20de%20An%C3%A1lisis%20de%20Valor%20Ganado%20-%20EVM%20V_1_0_0.md).

---

## 1. Variación de Cronograma

| Métrica / Aspecto | Detalle |
|---|---|
| **Resultados planificados** | Cinco hitos del Acta: H-01 Descubrimiento (11/09), H-02 Núcleo operativo con flota, pedidos, conductores y ruteo (09/10), H-03 Mapa, dashboard, PDF y tráfico (06/11), H-04 PMV `v1.0.0` (27/11) y H-05 Cierre (04/12). Al 04/12 se esperaba el 100 % del trabajo (PV = S/ 48,695.00). |
| **Resultados reales** | Pedidos, acceso MFA y flota se aceptaron el 09/10. Rutas, mapa e indicadores estimados el 30/10 (24 días después de H-03). Conducción, incidencias, reoptimización, indicadores observados, CI/CD y producción el 20/11. `v1.0.0` el 04/12. El valor ganado es S/ 31,757.38. |
| **Variación obtenida** | SV = EV − PV = **−S/ 16,937.62**; SPI = **0,65**. La meta OC-03 era SPI ≥ 0,95. En el periodo de cierre (semanas 14 y 15) el SPI fue 0,12, porque esas semanas produjeron documentación y no requisitos nuevos. H-03 se atrasó 24 días y H-04 7 días; H-05 se cumple en fecha. |
| **Causa raíz** | (1) Arranque tardío del código: el Sprint 1 terminó su corte del 28/09 con 0 de 2 historias y sin código base ejecutable (IMP-004, IMP-007). (2) Cambio de stack y dependencia mal secuenciada entre reenrutamiento y generación de rutas (IMP-006). (3) Capacidad a tiempo parcial no medida y estimaciones optimistas en integración. (4) Backlog de Jira incompleto, sin velocidad confiable para reprogramar (IMP-008). |
| **Respuesta planificada** | Replanificación funcional del 09/10, que reordenó los sprints por resultado para el usuario. Cierre administrativo de los Sprints 1–3 el 30/10. Priorización del flujo operativo completo en el Sprint 4. Diferimiento formal de RF-04.2, RF-06.1, RF-09.1, RF-10.1 y EN-001 a una fase posterior, para proteger el hito de cierre H-05. |

## 2. Variación de Costo

| Métrica / Aspecto | Detalle |
|---|---|
| **Resultados planificados** | BAC = **S/ 48,695.00**: 1 024 h de recursos humanos (S/ 45,320), licencias (S/ 1,155) y OPEX (S/ 2,220). Reserva de contingencia: S/ 5,843.40. Meta OK-02: \|CV\| ≤ 5 %. |
| **Resultados reales** | AC = **S/ 39,600.00**: 900 h declaradas (5 personas × 12 h × 15 semanas, por tarifa de rol) y S/ 0 en licencias e infraestructura. La reserva no se usó. Por rol: Director S/ 8,100 (plan S/ 7,560), Arquitecto S/ 9,000 (plan S/ 12,000), Desarrollo S/ 8,100 (plan S/ 10,080), Interfaz S/ 7,200 (plan S/ 8,960) y Calidad S/ 7,200 (plan S/ 6,720). |
| **Variación obtenida** | CV = EV − AC = **−S/ 7,842.62** (−24,7 % del EV); CPI = **0,80**. Frente al presupuesto, se gastaron S/ 9,095.00 menos (AC < BAC), pero cada sol rindió S/ 0,80 de valor. La meta OK-02 (\|CV\| ≤ 5 %) no se cumple. |
| **Causa raíz** | (1) Horas invertidas en trabajo que no generó valor contable: regularización de Jira y documentación de los Sprints 1–3, y reconciliación de documentos paralelos. (2) Estimación de la línea base sobre un alcance (metaheurística, PDF, tráfico) que no se construyó. (3) Sin registro real de horas: el AC se basa en la dedicación declarada (supuesto SUP-08), así que la precisión del CPI es limitada. |
| **Respuesta planificada** | No ejecutar el alcance diferido con el presupuesto actual. Presentar una nueva línea base para la fase siguiente con ETC = S/ 21,120.44 (EAC = BAC / CPI). Registrar horas reales por persona y semana desde el primer día. Usar la reserva solo con control de cambios. |

## 3. Variación de Calidad

| Métrica / Aspecto | Detalle |
|---|---|
| **Resultados planificados (métricas / criterios)** | OA-01: ≥ 70 % de RF (100 % de RF-01 a RF-07). OQ-04: motor ≤ 45 s con 150 pedidos. Cobertura ≥ 90 % en CI. WCAG 2.2 AA. OWASP sin vulnerabilidades críticas. SUS ≥ 68. Lighthouse ≥ 90. Disponibilidad ≥ 99 %. Pruebas E2E en tres navegadores. |
| **Resultados reales (defectos / pruebas)** | RF ponderado: **62,5 %** (10 cumplidos, 10 parciales y 4 diferidos de 24); RF-01 a RF-07: **70,6 %**. Motor: **1,13 s** con 150 pedidos y 12 vehículos. Cobertura CI: **95,14 %**. WCAG: **45/45** criterios por prueba automática. OWASP: sin vulnerabilidades críticas abiertas. SUS: **77,5** (grado B+, n = 5). Lighthouse móvil: **100**. Producción: **30/30** sondas y p95 de 279 ms; monitoreo **30/30** del 20/11 al 04/12. Playwright en CI: Chromium 24/24, Firefox 14/14 y WebKit 14/14. Al cierre: backend 231 aprobadas (9 solo en CI), frontend 134/134. Defectos del cierre: 1 alto (mapa con 403 en producción, corregido) y 2 bajos (corregidos). |
| **Variación obtenida** | Se cumplen o superan todas las metas técnicas de calidad del producto. Hay dos brechas: el alcance funcional (−7,5 puntos frente al 70 % de OA-01 en el total; −29,4 puntos frente al 100 % de RF-01 a RF-07) y la validación con usuarios reales (SUS sin personal de DistriRápido). SonarQube vigente no se ejecutó; el último *Quality Gate* PASSED es del commit histórico `9b31dd0`. |
| **Causa raíz** | Se priorizó entregar menos funciones, pero probadas, seguras y publicadas, antes que más funciones sin verificar. No hubo acceso a usuarios de la empresa para las pruebas de aceptación. Faltan los secretos de SonarQube en el repositorio. |
| **Respuesta planificada** | Declarar como requisitos eximidos en este proyecto RF-04.2, RF-06.1, RF-09.1 y RF-10.1. Repetir el SUS con al menos 5 personas de Planificación y Conducción de DistriRápido, registrando finalización y tiempo por tarea. Activar SonarQube en CI y la protección de `main` al iniciar la fase siguiente. |

---

## Historial de cambios

| Versión | Fecha | Autor | Cambio |
|---|---|---|---|
| 1.0.0 | 04/12/2026 | Zorrilla Apumayta, Alex Jesus | Primera emisión del reporte de variación de cierre. |
