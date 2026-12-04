[⬅️ Volver al README Principal](../../README.md)

# Reporte de Análisis de Valor Ganado - EVM (Earned Value Analysis Report)

| Proyecto | Presupuesto hasta la Conclusión (BAC) | Estado General | Versión |
|---|---|---|---|
| EcoLogística Huancayo (DistriRápido S.A.C.) | **S/ 48,695.00** (sin la reserva de contingencia de S/ 5,843.40) | 🟡 Ámbar: atrasado (SPI 0,65) y con sobrecosto relativo (CPI 0,80); el producto entregado funciona y está publicado | 1.0.0 |

**Fecha de corte:** 04/12/2026 (semana 15 de 15). **Periodo actual:** semanas 14–15 (21/11–04/12). **Corte anterior:** 20/11/2026 (semana 13, cierre del Sprint 4).

---

## 0. Cómo se calculó cada valor (reglas de medición)

Las reglas son públicas y reproducibles. El cálculo completo, semana a semana, está en el [Anexo A](#anexo-a-serie-semanal).

| Valor | Regla | Fuente |
|---|---|---|
| **BAC** | Subtotal del presupuesto aprobado: RR. HH. S/ 45,320 + licencias S/ 1,155 + OPEX S/ 2,220. La reserva (12 %) queda fuera del BAC y solo se libera por control de cambios. | [Presupuesto v1.2.0](../02%20Planificaci%C3%B3n/04%20Presupuesto%20del%20proyecto%20V_1_0_0.md) |
| **PV** | Línea base lineal: BAC / 15 semanas = **S/ 3,246.33 por semana** (24/08–04/12/2026, según el Acta). | [Acta, sección 5](../01%20Inicio/02.%20Acta%20de%20constituci%C3%B3n%20V_1_0_0.md) |
| **EV** | El BAC se divide en dos paquetes. **Producto** (S/ 41,135: RR. HH. sin la dirección, más licencias y OPEX): EV = puntos de requisito / 24 × S/ 41,135. Cada uno de los 24 RF vale 1 si está cumplido, 0,5 si es parcial y 0 si está pendiente. **Gestión y cierre** (S/ 7,560: horas de dirección): EV = entregables aceptados / 10 × S/ 7,560. Los entregables son: Inicio, Planificación, paquetes de los Sprints 1–4, Green IT, cierre, video y sustentación. | [Requisitos funcionales](../01%20Inicio/06.%20Requisitos%20funcionales%20V_1_0_0.md) y [Tablero, sección 2](04%20Tableros%20de%20Control%20-%20H%C3%ADbridos%20V_1_0_0.md) |
| **AC** | **Dedicación declarada por el equipo** (no hubo hoja de horas): 12 h por semana por integrante (SUP-08) × tarifa de su rol (45 + 50 + 45 + 40 + 40 = S/ 220 por hora del equipo) = **S/ 2,640 por semana**. Licencias e infraestructura: S/ 0, porque no hubo desembolsos (planes gratuitos). | [Supuestos](../01%20Inicio/04.%20Registro%20de%20supuestos%20y%20restricciones%20V_1_0_0.md) |

> **Limitación declarada:** el AC no proviene de un registro de horas, sino de la dedicación que el equipo declara. Si las horas reales fueron otras, el CPI cambia en la misma proporción; el SPI no depende del AC.

Estado de los 24 requisitos al corte: **10 cumplidos** (RF-01.1, 01.2, 02.1, 02.2, 02.3, 03.3, 04.1, 07.1, 07.2 y 11.1), **10 parciales** (RF-03.1, 03.2, 03.4, 03.5, 05.1, 05.2, 08.1, 08.2, 08.3 y 11.2) y **4 diferidos** (RF-04.2, 06.1, 09.1 y 10.1). Suman **15 de 24 puntos (62,5 %)**. Entregables de gestión aceptados: **8 de 10** (faltan el video y la sustentación, posteriores al corte).

## 1. Métricas de Desempeño EVM

| Métrica / Indicador | Periodo Actual (sem. 14–15) | Acumulado Periodo Actual (al 04/12) | Acumulado Periodo Anterior (al 20/11) |
|---|---:|---:|---:|
| Valor Planificado (PV) | S/ 6,492.67 | S/ 48,695.00 | S/ 42,202.33 |
| Valor Ganado (EV) | S/ 756.00 | S/ 31,757.38 | S/ 31,001.38 |
| Costo Real (AC) | S/ 5,280.00 | S/ 39,600.00 | S/ 34,320.00 |
| Variación del Cronograma (SV = EV − PV) | −S/ 5,736.67 | **−S/ 16,937.62** | −S/ 11,200.95 |
| Variación del Costo (CV = EV − AC) | −S/ 4,524.00 | **−S/ 7,842.62** | −S/ 3,318.62 |
| Índice de Desempeño del Cronograma (SPI = EV / PV) | 0,1164 | **0,6522** | 0,7346 |
| Índice de Desempeño del Costo (CPI = EV / AC) | 0,1432 | **0,8020** | 0,9033 |

**Comprobación de los cálculos (acumulado al 04/12):**

- SV = 31,757.38 − 48,695.00 = −16,937.62
- CV = 31,757.38 − 39,600.00 = −7,842.62
- SPI = 31,757.38 / 48,695.00 = 0,6522
- CPI = 31,757.38 / 39,600.00 = 0,8020
- EV de producto = 15 / 24 × 41,135 = 25,709.38; EV de gestión = 8 / 10 × 7,560 = 6,048.00

**Interpretación.** Por cada sol planificado se ganaron S/ 0,65 de valor, y por cada sol gastado, S/ 0,80. El periodo de cierre empeora ambos índices porque sus dos semanas produjeron un solo entregable de gestión (los documentos de cierre) y ningún requisito nuevo, mientras el equipo seguía dedicando horas.

## 2. Porcentajes de Avance Acumulado (Respecto al BAC)

- **Porcentaje Planificado (PV / BAC):** 100,00 %
- **Porcentaje Ganado (EV / BAC):** 65,22 %
- **Porcentaje Gastado (AC / BAC):** 81,32 %

Se gastó el 81 % del presupuesto para obtener el 65 % del valor: quedan 34,78 % del trabajo y 18,68 % del presupuesto.

## 3. Análisis de Desviaciones

- **Causa raíz de la variación del cronograma:** el código empezó tarde (0 de 2 historias al corte del Sprint 1, sin código base ejecutable hasta octubre: IMP-004 e IMP-007). Hubo un cambio de stack y una dependencia mal ordenada entre el motor de rutas y el reenrutamiento (IMP-006). La capacidad a tiempo parcial no se midió antes de comprometer los sprints.
- **Impacto en el cronograma:** el SPI empezó muy bajo (0,12 en la semana 4) y mejoró en cada sprint (0,55 → 0,64 → 0,73), pero no alcanzó la meta OC-03 de 0,95. H-03 se cumplió con 24 días de atraso y H-04 con 7. El 34,8 % pendiente no cabe en el calendario académico y pasa a una fase siguiente. El cierre H-05 se mantiene el 04/12.
- **Causa raíz de la variación del costo:** horas consumidas en trabajo sin valor de producto (regularización de Jira y de los documentos de los Sprints 1–3, reconciliación de documentación paralela), y una línea base estimada sobre un alcance mayor (metaheurística, PDF, tráfico, compensación) que no se construyó.
- **Impacto en el presupuesto:** no hubo sobregasto en efectivo (AC < BAC y reserva intacta), pero el rendimiento de S/ 0,80 por sol indica que terminar todo el alcance costaría unos **S/ 12,025** más que el BAC. Eso supera la reserva de S/ 5,843.40. El TCPI necesario para terminar dentro del BAC es **1,86** ((48,695 − 31,757.38) / (48,695 − 39,600)), lo que no es realista. Hace falta una nueva línea base para la fase siguiente.

## 4. Estimaciones a la Conclusión (EAC)

- **Fórmula 1 (EAC = BAC / CPI):** 48,695.00 / 0,8020 = **S/ 60,720.44**
- **Fórmula 2 (EAC = BAC / (CPI × SPI)):** 48,695.00 / (0,8020 × 0,6522) = 48,695.00 / 0,5230 = **S/ 93,105.34**
- **Fórmula 3 (EAC = AC + [(BAC − EV) / (CPI × SPI)]):** 39,600.00 + (16,937.62 / 0,5230) = **S/ 71,984.90**

Los cálculos usan los índices sin redondear: CPI 0,801954 y SPI 0,652169.

**EAC seleccionado, justificación y explicación:** se elige la **Fórmula 1, EAC = S/ 60,720.44** (VAC = BAC − EAC = −S/ 12,025.44; ETC = EAC − AC = S/ 21,120.44).

- El alcance pendiente no se ejecutará con este calendario académico, sino en una fase nueva sin fecha impuesta. Las fórmulas 2 y 3 castigan el costo restante por el atraso del cronograma (SPI). Ese supuesto vale cuando hay que recuperar el retraso con más recursos, horas extra o compresión, y aquí no aplica.
- Lo que sí persiste es la eficiencia del equipo por sol invertido (CPI 0,80). Esa eficiencia mejoró en los sprints 2–4 (0,67 → 0,79 → 0,90) antes de bajar en el cierre por el trabajo documental. Usarla sin corregirla es prudente sin ser pesimista.
- La Fórmula 3 (S/ 71,984.90) queda como **escenario de riesgo**, si la fase siguiente vuelve a tener una fecha fija. La Fórmula 2 (S/ 93,105.34) se descarta porque aplica el CSI de 0,52 a todo el BAC, incluido el trabajo ya ganado.

## 5. Gráfico de tendencia

![Valor ganado acumulado (EVM)](evidencias/tablero-01-evm-lineas.png)

La brecha entre PV (azul) y EV (verde) es el SV; la brecha entre AC (naranja) y EV es el CV. El EV sube en escalones en las semanas 7, 10 y 13, que son las aceptaciones de los sprints.

## Anexo A. Serie semanal

| Semana | Fin de semana | PV acumulado | EV acumulado | AC acumulado | Puntos RF (de 24) | Entregables de gestión (de 10) |
|---:|---|---:|---:|---:|---:|---:|
| 1 | 28/08 | 3,246.33 | 756.00 | 2,640 | 0 | 1 |
| 2 | 04/09 | 6,492.67 | 756.00 | 5,280 | 0 | 1 |
| 3 | 11/09 | 9,739.00 | 1,512.00 | 7,920 | 0 | 2 |
| 4 | 18/09 | 12,985.33 | 1,512.00 | 10,560 | 0 | 2 |
| 5 | 25/09 | 16,231.67 | 1,512.00 | 13,200 | 0 | 2 |
| 6 | 02/10 | 19,478.00 | 2,268.00 | 15,840 | 0 | 3 |
| 7 | 09/10 | 22,724.33 | 12,450.77 | 18,480 | 5,5 | 4 |
| 8 | 16/10 | 25,970.67 | 12,450.77 | 21,120 | 5,5 | 4 |
| 9 | 23/10 | 29,217.00 | 12,450.77 | 23,760 | 5,5 | 4 |
| 10 | 30/10 | 32,463.33 | 20,919.58 | 26,400 | 10 | 5 |
| 11 | 06/11 | 35,709.67 | 20,919.58 | 29,040 | 10 | 5 |
| 12 | 13/11 | 38,956.00 | 21,675.58 | 31,680 | 10 | 6 |
| 13 | 20/11 | 42,202.33 | 31,001.38 | 34,320 | 15 | 7 |
| 14 | 27/11 | 45,448.67 | 31,001.38 | 36,960 | 15 | 7 |
| 15 | 04/12 | 48,695.00 | 31,757.38 | 39,600 | 15 | 8 |

---

## Historial de cambios

| Versión | Fecha | Autor | Cambio |
|---|---|---|---|
| 1.0.0 | 04/12/2026 | Zorrilla Apumayta, Alex Jesus | Primera emisión: EVM acumulado y del periodo, tres EAC y la regla de medición de cada valor. |
