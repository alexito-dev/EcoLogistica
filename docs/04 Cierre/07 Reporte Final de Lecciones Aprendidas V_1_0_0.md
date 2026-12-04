[⬅️ Volver al README Principal](../../README.md)

# Reporte Final de Lecciones Aprendidas (Final Lessons Learned Report)

| Proyecto | Fecha de Reunión de Cierre | Versión |
|---|---|---|
| EcoLogística Huancayo (DistriRápido S.A.C.) | 04/12/2026 | 1.0.0 |

Fuentes: retrospectivas de los [Sprints 1](../03%20Implementaci%C3%B3n/Sprint%2001/04%20Retrospectiva%20del%20Sprint%20V_1_0_0.md), [2](../03%20Implementaci%C3%B3n/Sprint%2002/04%20Retrospectiva%20del%20Sprint%20V_1_0_0.md), [3](../03%20Implementaci%C3%B3n/Sprint%2003/02%20Retrospectiva%20del%20Sprint%20V_1_0_0.md) y [4](../03%20Implementaci%C3%B3n/Sprint%2004/02%20Retrospectiva%20del%20Sprint%20V_1_0_0.md), registros de impedimentos, el [EVM](03%20Reporte%20de%20An%C3%A1lisis%20de%20Valor%20Ganado%20-%20EVM%20V_1_0_0.md) y la revisión de cierre del 04/12/2026.

---

## 1. Matriz Consolidada de Aprendizajes

| Categoría de Gestión | Prácticas Efectivas (Qué mantener) | Oportunidades de Mejora (Qué evitar/ajustar) | Recomendación para Futuros Equipos |
|---|---|---|---|
| **Desempeño del Equipo (Dinámica ágil y general)** | Roles claros por especialidad (dirección, API, optimización, interfaz y calidad). Conventional Commits y ramas `sprint-N/*`. Retrospectivas con acciones, responsable, fecha y métrica. | Documentación redactada en paralelo que luego hubo que reconciliar. Conocimiento concentrado: solo una persona podía reproducir ciertas pruebas, como Firefox local. | Acordar la estructura de carpetas y plantillas en la semana 1. Hacer rotación de pares en tareas críticas (CI, despliegue y E2E) para que al menos dos personas sepan ejecutarlas. |
| **Evolución y Control del Alcance (Predictivo vs. Adaptativo)** | Metas de sprint escritas como acciones del usuario («Planificación genera una ruta y la vuelve a abrir»). Diferimiento explícito y trazado de lo no construido, sin presentarlo como hecho. | El Acta comprometió 24 RF y un motor metaheurístico antes de conocer la capacidad real. El replanteamiento del 09/10 llegó tarde. La banda «Parcial» del flujo acumulado creció más que la de «Cumplido». | Comprometer en el Acta un núcleo mínimo (en este proyecto, RF-01 a RF-07) y dejar el resto como opcional priorizado. Limitar el trabajo en curso y cerrar cada RF antes de abrir otro. |
| **Desempeño e Integración del Cronograma Híbrido** | Hitos predictivos fijos (H-00 a H-05) combinados con sprints. El hito de cierre H-05 se cumplió en fecha gracias a la priorización del Sprint 4. | El Sprint 1 cerró con 0 de 2 historias por falta de código base. El SPI empezó en 0,12 y nunca llegó a 0,95. Los sprints de Jira no siempre coincidieron con el trabajo real (regularización del 30/10). | Tener el esqueleto ejecutable (repositorio, CI y una pantalla con API) en la semana 2, antes del primer sprint. Que el sprint de Jira y la rama de GitHub se abran y cierren juntos. |
| **Gestión del Presupuesto y Costos** | Presupuesto por rol, tarifa y categoría, con reserva separada y regla de uso. Elección de servicios gratuitos (OSM/Leaflet, GitHub Actions, planes libres) que dejó en S/ 0 el gasto no laboral. | No se registraron horas reales, así que el AC del EVM depende de la dedicación declarada (12 h por semana). Las horas de regularización documental no generaron valor (CPI 0,80). | Llevar una hoja de horas semanal por persona y tarea desde el primer día (por ejemplo, el registro de trabajo de Jira). Calcular el EVM en cada cierre de sprint, no solo al final. |
| **Técnicas de Estimación (Velocidad, duración, recursos)** | Benchmark automático del motor (150 pedidos en 1,13 s) para validar un requisito no funcional con datos. Medir antes de optimizar: Lighthouse guió la reducción del 96,5 % de la carga. | Velocidad no medible en los Sprints 3 y 4 por tarjetas creadas tarde o sin estimar. Estimaciones optimistas en integración (TOTP de un solo uso en E2E, despliegue). | Estimar con la capacidad medida (horas disponibles por persona). Hacer una prueba de concepto de un día antes de comprometer cualquier integración nueva. No iniciar un sprint con tarjetas sin puntos. |
| **Procesos de Aseguramiento de Calidad** | Cuatro capas automáticas (estilo y análisis, unitarias e integración con PostGIS, E2E en tres navegadores, Lighthouse) y cobertura del 95,14 %. Pruebas que respetan la seguridad (no se desactiva el MFA para probar). Pruebas de cabeceras de seguridad. | SonarQube no se ejecutó en CI por falta de secretos. Tampoco hubo protección de `main` ni revisión por pares. Una cabecera de seguridad (`Referrer-Policy: no-referrer`) rompió el mapa en producción y ninguna prueba lo detectó. | Activar desde el inicio la protección de rama, la revisión obligatoria y la puerta de calidad. Agregar una prueba de humo visual en producción que verifique que los recursos externos (teselas) carguen. |
| **Involucramiento de Interesados (Stakeholders)** | Demostraciones por sprint con criterios verificables. SUS con protocolo documentado y sus límites declarados (n = 5 voluntarios). | Sin sesiones con personal real de Planificación y Conducción de DistriRápido. Los objetivos de impacto (OQ-01 a OQ-03) solo se probaron con datos sintéticos. | Agendar desde la planificación al menos dos sesiones con usuarios reales: una de descubrimiento y una de validación con SUS. Pedir un lote de datos históricos anonimizados para medir el impacto real. |
| **Gestión de Riesgos, Incidentes e Impedimentos** | Registro cuantitativo de riesgos (probabilidad × impacto) con dueño y respuesta. RSK-02 (rendimiento del motor) se mitigó con benchmark continuo y no ocurrió. Los impedimentos se registraron con fecha de apertura y cierre. | IMP-006, IMP-007 e IMP-008 quedaron abiertos varias semanas. Los incidentes de CI (concurrencia que canceló tres despliegues) y de producción (mapa) se descubrieron al publicar. | Revisar los impedimentos en cada daily con un plazo máximo de 5 días para escalar. Tener un entorno de *staging* donde se prueben el despliegue y las cabeceras antes de producción. |

## 2. Conclusiones de la Retrospectiva de Cierre

1. **Calidad sobre cantidad funcionó, pero se planificó al revés.** El producto entregado es completo de punta a punta, está probado en tres navegadores, es accesible, seguro y está publicado con monitoreo al 100 %. El costo fue entregar el 62,5 % del alcance ponderado frente a un Acta que prometía mucho más. La próxima vez, el alcance comprometido debe salir de la capacidad medida, no de la ambición inicial.
2. **El primer mes define el proyecto.** El SPI de 0,12 en la semana 4 se arrastró hasta el final (0,65). Ninguna mejora posterior por sprint (0,55 → 0,64 → 0,73) alcanzó para recuperarlo. Tener el esqueleto técnico en la semana 2 es la acción de mayor impacto.
3. **Medir es parte del trabajo.** Sin hoja de horas, sin estimaciones en Jira y sin registro de ánimo, el EVM, el burndown y el Mood Chart pierden precisión. Las métricas que sí se automatizaron (pruebas, cobertura, rendimiento y disponibilidad) fueron las más confiables del proyecto.
4. **Lo que no está en el código se pierde.** El parche manual de la cabecera en el servidor se habría revertido con el siguiente despliegue. Se llevó al código con su prueba. Regla: todo cambio operativo pasa por el repositorio.
5. **Honestidad documental como práctica.** Separar lo medido de lo pendiente, sin inventar cifras, permitió que cada reporte sea auditable y que este cierre se construya con datos verificables.

---

## Historial de cambios

| Versión | Fecha | Autor | Cambio |
|---|---|---|---|
| 1.0.0 | 04/12/2026 | Zorrilla Apumayta, Alex Jesus | Primera emisión del reporte de lecciones aprendidas. |
