[⬅️ Volver al README Principal](../../README.md)

# Tableros de Control Híbridos (Hybrid Dashboards)

| Proyecto | Frecuencia de Actualización | Versión |
|---|---|---|
| EcoLogística Huancayo (DistriRápido S.A.C.) | Por sprint (cortes 09/10, 30/10 y 20/11) y al cierre (04/12/2026). Disponibilidad: automática cada 6 h ([`monitoreo.yml`](../../.github/workflows/monitoreo.yml)). Pruebas: en cada `push` ([`ci.yml`](../../.github/workflows/ci.yml), [`tests.yml`](../../.github/workflows/tests.yml)). | 1.0.0 |

---

## 1. Justificación de Métricas (Principio Less is More)

**Necesidades de los interesados**

| Interesado | Pregunta que necesita responder | Métrica elegida |
|---|---|---|
| Patrocinador (Gerencia de DistriRápido) | ¿Vamos a tiempo y dentro del dinero? | SPI, CPI y EAC |
| Docente / evaluador | ¿Qué parte del alcance comprometido está terminada y verificada? | % de RF ponderado y semáforo por componente |
| Planificación y Conducción (usuarios) | ¿El sistema funciona y es fácil de usar? | Disponibilidad, SUS y pruebas E2E |
| Equipo Scrum | ¿Dónde se atasca el trabajo? | Flujo acumulado de requisitos y radiadores ([documento 05](05%20Radiadores%20de%20Informaci%C3%B3n%20V_1_0_0.md)) |

**Criterios de selección de KPIs**

1. **Uno por pregunta**: se descartaron la velocidad en puntos (Jira no tiene estimaciones completas para los Sprints 3 y 4) y la cobertura por módulo (la cubre el CI).
2. **Medible sin intervención manual**, siempre que se pueda: pruebas, disponibilidad y cobertura salen de GitHub Actions.
3. **Con umbral explícito** tomado del Acta (OC-03 SPI ≥ 0,95; OK-02 \|CV\| ≤ 5 %; OA-01 ≥ 70 % de RF) o de la norma (SUS ≥ 68).
4. **Que combine lo predictivo y lo adaptativo**: el EVM mide la línea base del Acta; el flujo acumulado y los radiadores miden la entrega iterativa.

Reglas del semáforo: 🟢 cumple el umbral; 🟡 hasta 10 puntos porcentuales por debajo o con una dependencia pendiente; 🔴 más de 10 puntos por debajo o bloqueado.

## 2. Tabla Semáforo (RAG Chart) por Componente

| Componente / Entregable | Enfoque (Predictivo/Adaptativo) | Estado (🟢 Verde / 🟡 Ámbar / 🔴 Rojo) | Observación / Umbral |
|---|---|---|---|
| Cronograma (EVM) | Predictivo | 🔴 Rojo | SPI 0,65 frente a ≥ 0,95 (OC-03); H-03 +24 días, H-04 +7 días, H-05 en fecha |
| Costo (EVM) | Predictivo | 🟡 Ámbar | CPI 0,80 y CV −24,7 % frente a \|CV\| ≤ 5 % (OK-02); sin sobregasto en efectivo, reserva intacta |
| Alcance total (24 RF) | Predictivo | 🟡 Ámbar | 62,5 % ponderado frente a ≥ 70 % (OA-01); 4 RF diferidos |
| Acceso MFA/TOTP y roles (RF-11.1) | Adaptativo (Sprint 1) | 🟢 Verde | Cumplido; TOTP cifrado en reposo y de un solo uso |
| Pedidos e importación CSV (RF-02.x) | Adaptativo (Sprints 1 y 4) | 🟢 Verde | 3 de 3 cumplidos |
| Flota y disponibilidad (RF-01.x) | Adaptativo (Sprint 2) | 🟢 Verde | 2 de 2 cumplidos; E2E aprobado el 09/10 |
| Motor de rutas y mapa (RF-03.x, RF-04.1) | Adaptativo (Sprint 3) | 🟡 Ámbar | 150 pedidos en 1,13 s (meta ≤ 45 s); heurística en lugar de VRPTW completo; sin pesos configurables |
| Conducción, incidencias y reoptimización (RF-07.x, RF-08.x) | Adaptativo (Sprint 4) | 🟡 Ámbar | RF-07.1 y 07.2 cumplidos; RF-08.x parciales (sin licencia del conductor ni modo sin conexión) |
| Indicadores estimados y observados (RF-05.x) | Adaptativo (Sprints 3 y 4) | 🟡 Ámbar | CO₂e, puntualidad y recorrido observados; falta el filtro por vehículo, conductor y distrito |
| Reporte PDF, tráfico, preferencias y compensación (RF-06.1, 04.2, 09.1, 10.1) | Predictivo (Acta) | 🔴 Rojo | Diferidos a una fase posterior |
| Calidad automatizada (CI, E2E, cobertura) | Adaptativo | 🟢 Verde | Cobertura 95,14 %; Playwright 24/14/14 en verde; 231 + 134 pruebas al cierre |
| Producción y disponibilidad | Adaptativo | 🟢 Verde | 30/30 sondas del monitoreo (20/11–04/12); despliegue automático por SSH |
| Usabilidad (SUS) | Adaptativo | 🟡 Ámbar | 77,5 (B+) supera 68, pero con n = 5 voluntarios y sin personal de la empresa |
| Documentación de gestión (Inicio → Cierre) | Predictivo | 🟢 Verde | 8 de 10 entregables al corte; video y sustentación el 04/12 |

## 3. Gráficos de Desempeño Predictivo y Ágil

### 3.1 Tendencias de Variación y Valor Ganado (Líneas)

![Gráfico EVM](evidencias/tablero-01-evm-lineas.png)

**Interpretación:** el PV crece de forma lineal hasta S/ 48,695. El EV avanza en escalones en cada aceptación de sprint (semanas 7, 10 y 13) y queda en S/ 31,757. El AC (dedicación declarada) llega a S/ 39,600. La distancia PV–EV (SV = −S/ 16,938) se reduce en términos relativos entre las semanas 7 y 13 (SPI de 0,55 a 0,73) y vuelve a crecer en el cierre, cuando no se ganan requisitos nuevos. Detalle en el [EVM](03%20Reporte%20de%20An%C3%A1lisis%20de%20Valor%20Ganado%20-%20EVM%20V_1_0_0.md).

### 3.2 Flujo Acumulado / Áreas Apiladas

![Flujo Acumulado](evidencias/tablero-02-flujo-acumulado.png)

**Interpretación:** hasta la semana 6 los 24 requisitos están pendientes: es el cuello de botella del arranque (sin código base). Desde la semana 7 la banda «Cumplido» crece en cada sprint (5 → 7 → 10). La banda «Parcial» se ensancha más rápido (1 → 6 → 10): el equipo abre funcionalidad nueva antes de cerrar del todo la anterior. Es la señal para limitar el trabajo en curso en la fase siguiente. La banda «Pendiente» termina en 4 (los RF diferidos).

### 3.3 Relación Costo-Cronograma (SPI vs. CPI con tamaño CSI)

![Gráfico de Burbujas](evidencias/tablero-03-burbujas-spi-cpi.png)

**Interpretación:** todos los cortes están en el cuadrante «atrasado y con sobrecosto» (SPI < 1 y CPI < 1). La trayectoria mejora sprint a sprint: el CSI pasa de 0,02 (semana 4) a 0,37, 0,51 y 0,66 (Sprint 4). El cierre (naranja, CSI 0,52) retrocede por las dos semanas de trabajo documental sin requisitos nuevos. Ningún corte alcanza la meta (esquina superior derecha).

### 3.4 Medidores de Estado (Gauges) / Gráficos de Barras

![Medidores y Barras](evidencias/tablero-04-medidores-barras.png)

**Interpretación:** los indicadores de **calidad del producto** cumplen su meta: pruebas al 100 % y SUS 77,5 frente a 68. Los de **gestión** no la cumplen: SPI 0,65 y CPI 0,80 frente a 0,95; alcance ponderado 62,5 % frente a 70 %. RF-01 a RF-07 queda en 70,6 % frente al 100 % del Acta. El tablero resume el cierre: lo que se entregó está bien hecho, pero se entregó menos de lo comprometido.

---

## Historial de cambios

| Versión | Fecha | Autor | Cambio |
|---|---|---|---|
| 1.0.0 | 04/12/2026 | Zorrilla Apumayta, Alex Jesus | Primera emisión: semáforo por componente y cuatro gráficos generados con los datos del EVM. |
