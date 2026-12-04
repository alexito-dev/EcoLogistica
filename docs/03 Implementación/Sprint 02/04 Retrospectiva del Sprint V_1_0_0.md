# Retrospectiva del sprint

[← Volver al README Principal](../../../README.md)

**Nombre del Proyecto:** EcoLogística Huancayo — Plataforma de Optimización de Rutas Sostenibles de Última Milla

**Líder del Proyecto:** Alex Jesus Zorrilla Apumayta

## Metadatos del documento

| Campo | Valor |
|---|---|
| Versión | 1.16.0 |
| Sprint | ECO Sprint 2 (inicio 29/09/2026; revisión 09/10/2026) |
| Fecha de la retrospectiva | 02/10/2026 (corte de mitad de sprint; se confirma en la reunión del 09/10) |
| Facilitador | Alex Zorrilla |
| Participantes | Alex Zorrilla, Anco Porras, Jhean Pier Julio, Alexander Daniel Hilario Talavera, Jhoanna Hade Vera Zea, Jose Luis Isidro Casio |
| Entradas | [01 Informe de estado](01%20Informe%20de%20estado%20del%20proyecto%20V_1_0_0.md) · [02 Registro de Impedimentos](02%20Registro%20de%20Impedimentos%20V_1_0_0.md) · [03 Revisión del Sprint](03%20Revisi%C3%B3n%20del%20Sprint%20V_1_0_0.md) · [Retrospectiva del Sprint 1](../Sprint%2001/04%20Retrospectiva%20del%20Sprint%20V_1_0_0.md) |

> **Nota de rebase funcional posterior (09/10/2026):** la línea base vigente mantiene MFA/roles y pedidos persistentes como Sprint 1, asigna flota a Sprint 2 y rutas a Sprint 3, y conserva el propósito de ejecución por Conducción para Sprint 4. Esta retrospectiva conserva su corte del 02/10; los criterios funcionales actuales están en el [plan de sprints](../../02%20Planificaci%C3%B3n/05%20Plan%20funcional%20de%20sprints%20V_1_17_0.md).

> **Evidencia de implementación posterior (09/10/2026):** la gestión de flota ya cuenta con migración, API y pantalla; la E2E aislada confirmó alta, consulta, disponibilidad por fecha y permanencia tras reiniciar la API. Los comentarios de esta retrospectiva sobre flota y persistencia describen el corte histórico del 02/10. En el alcance vigente, EN-005 aún requiere persistencia de cuentas y rutas, además de proteger los secretos TOTP.

> **Resultado posterior del E2E de aceptación (09/10/2026):** se ejecutaron los cinco criterios funcionales de flota en navegador y los cinco aprobaron, incluida la regla de elegibilidad de unidades en Mantenimiento/Inactivo y la persistencia tras reiniciar la API. El ensayo se hizo con cuentas y PostGIS temporales aislados, luego retirados. La retrospectiva original del 02/10 no se reescribe ni se afirma que se haya celebrado la reunión formal de revisión; el resultado técnico queda registrado en la [revisión del Sprint 2](03%20Revisi%C3%B3n%20del%20Sprint%20V_1_0_0.md).

> **Estado Jira posterior (09/10/2026, 13:30 hora de Lima):** Jira ya refleja la rebase de Sprint 2 a flota. ECO-12 y ECO-19 están en `Listo` y constituyen las 2 incidencias actuales del sprint (10 puntos estimados). ECO-9 y ECO-15 conservan su asociación histórica al Sprint 1 cerrado; ECO-16 y ECO-20 están completadas en el backlog, fuera del Sprint 2. ECO-15 sigue pendiente de replanificación posterior. El Sprint 2 está activo y la revisión está programada para las 15:40; esta actualización no anticipa el resultado de la reunión.

> **Aprobación del incremento (09/10/2026):** el usuario confirmó que el incremento de flota del Sprint 2 está aprobado. No se comunicaron acuerdos adicionales ni detalles de asistencia; las acciones retrospectivas existentes conservan su estado y seguimiento. Jira mantiene Sprint 2 activo hasta su cierre administrativo.

## Historial de cambios

| Versión | Fecha | Autor | Cambio |
|---|---|---|---|
| 1.0.0 | 02/10/2026 | Alex Zorrilla | Primera emisión: seguimiento de las acciones del Sprint 1, análisis en los cuatro ejes y plan de acción para el Sprint 3. |
| 1.1.0 | 09/10/2026 | Anco Porras, Jhean Pier Julio | Seguimiento de Jira: Sprint 1 cerrado administrativamente, Sprint 2 activo y ECO-20 registrada sin puntos. Esta retrospectiva es intermedia; la revisión y retrospectiva final siguen pendientes. |
| 1.1.1 | 09/10/2026 | Anco Porras, Jhean Pier Julio | Se actualiza A6 al flujo de ramas breves desde `main` y PR hacia `main`; la retrospectiva continúa como intermedia hasta la reunión del Sprint 2. |
| 1.2.0 | 09/10/2026 | Anco Porras, Jhean Pier Julio | Se corrigen el seguimiento de las acciones, el estado de Jira y el balance al corte previo a la revisión; se registra IMP-003 reabierto. |
| 1.3.0 | 09/10/2026 | Anco Porras, Jhean Pier Julio | Se aclara el corte histórico de autoría de commits y se actualiza el dato con el historial de Git hasta el 09/10. |
| 1.4.0 | 09/10/2026 | Anco Porras, Jhean Pier Julio | Se actualiza el estado de ECO-20: además de no tener estimación aprobada, Jira aún no muestra una persona asignada. |
| 1.5.0 | 09/10/2026 | Anco Porras, Jhean Pier Julio | Se centra la acción de Sprint 3 en completar un recorrido de Planificación y se deja la tecnología como trabajo que habilita esa tarea. |
| 1.6.0 | 09/10/2026 | Anco Porras, Jhean Pier Julio | Se registra que pedidos y ubicaciones ya sobreviven al reinicio con PostGIS; EN-005 sigue pendiente para usuarios, flota y rutas. |
| 1.7.0 | 09/10/2026 | Anco Porras, Jhean Pier Julio | Se alinea A10 con ECO-21 y se separa la persistencia de pedidos ya completada en ECO-16 del trabajo futuro. |
| 1.8.0 | 09/10/2026 | Anco Porras, Jhean Pier Julio | Se anota la rebase funcional posterior y se conserva el corte intermedio original de la retrospectiva. |
| 1.9.0 | 09/10/2026 | Anco Porras, Jhean Pier Julio | Se documenta la E2E de flota posterior y se actualiza el alcance restante de EN-005. |
| 1.10.0 | 09/10/2026 | Anco Porras, Jhean Pier Julio | Se alinea el trabajo candidato de Sprint 3 y EN-005 con la flota ya implementada en Sprint 2. |
| 1.11.0 | 09/10/2026 | Anco Porras, Jhean Pier Julio | Se agrega el resultado posterior: 5/5 criterios E2E de aceptación funcional de flota aprobados. |
| 1.12.0 | 09/10/2026 | Anco Porras, Jhean Pier Julio | Se actualiza el estado de Jira tras el rebase: Sprint 2 queda con ECO-12 y ECO-19 en `Listo`; las observaciones siguientes conservan el corte del 02/10. |
| 1.13.0 | 09/10/2026 | Anco Porras, Jhean Pier Julio | Se actualiza A9 tras corregir las categorías de `En revisión / QA` y `Finalizada`. |
| 1.14.0 | 09/10/2026 | Anco Porras, Jhean Pier Julio | Se verifica el tablero Jira normalizado y se corrige la ubicación actual de ECO-9, ECO-15, ECO-16 y ECO-20; IMP-003 permanece abierto solo por la versión de entrega ausente. |
| 1.15.0 | 09/10/2026 | Anco Porras, Jhean Pier Julio | Se añade la aprobación del incremento confirmada por el usuario sin alterar los acuerdos retrospectivos existentes. |
| 1.16.0 | 30/10/2026 | Hilario Talavera, Alexander Daniel | Se enlaza la Revisión del Sprint 03 (30/10/2026), que recoge la vista previa de rutas, el mapa y los indicadores; el corte histórico del documento no cambia. |

## Seguimiento de las acciones del Sprint 1

| Acción del Sprint 1 | Estado | Evidencia |
|---|---|---|
| A1 — *Definition of Ready* con dependencias | Parcial | HU-006 no se volvió a comprometer sin el motor; falta formalizar la checklist en Jira |
| A2 — *Definition of Done* con código, pruebas y demostración | Cumplida | HU-001 y la autenticación cerradas con pruebas en verde y demostración ensayada |
| A3 — Base de código de backend y frontend | Cumplida | `backend/` (FastAPI) y `frontend/` (React + Vite) con scripts de ejecución y prueba |
| A4 — Primer cambio OpenSpec completo | Cumplida | `registro-pedidos` y `autenticacion-mfa` implementados, verificados y archivados |
| A5 — CI mínimo | No cumplida | Sin GitHub Actions; las pruebas solo se ejecutan en local |
| A6 — *Planning Poker* y backlog completo en Jira | Parcial | ECO-20 se creó el 09/10 sin puntos ni persona asignada; faltan siete tarjetas de backlog y evidencia de *Planning Poker*. |
| A7 — Prototipo del motor y benchmark | No cumplida | Sin código de optimización |
| A8 — Registro de decisiones técnicas (ADR) | Parcial | La ratificación del stack quedó registrada en el historial del documento 10, no como ADR independiente |
| A9 — Releases y tablero de 4 columnas en Jira | Parcial | El tablero ya tiene cuatro columnas en español, con sus categorías verificadas. Jira todavía no tiene versión de entrega, por lo que A9 no está completa e IMP-003 sigue abierto por ese punto. |
| A10 — Validar el backlog con el docente | Sin evidencia | La aprobación del incremento de flota quedó comunicada; no se recibieron detalles que evidencien una validación del backlog. Mantener el seguimiento de A10 hasta registrar esa actividad. |

**Balance al corte previo a la revisión:** 3 de 10 acciones cumplidas, 3 parciales, 3 no cumplidas y 1 sin evidencia. Las cumplidas son justamente las que desbloquearon la entrega de software.

## ¿Qué aprendimos?

1. **Especificar antes de programar sí ahorra trabajo.** La auditoría de la especificación de seguridad encontró 13 problemas antes de escribir código: la duración del bloqueo no estaba definida, se podían reutilizar códigos y los mensajes revelaban si una cuenta existía. Corregirlos en el documento costó minutos; en producción habrían sido vulnerabilidades.
2. **Las pruebas en verde no garantizan que el sistema funcione en real.** Las 100 pruebas del backend pasaban, pero los eventos de auditoría no aparecían en la consola del servidor (IMP-012). Solo la verificación extremo a extremo contra el servidor real lo reveló. La demostración ensayada es parte de la *Definition of Done*.
3. **Una decisión de arquitectura sin evidencia se paga dos veces.** El cambio de stack del 18/09 y su reversión del 29/09 (IMP-009) obligaron a reescribir cinco documentos. Desde ahora, un cambio de stack exige ADR y matriz.
4. **Reducir el alcance al incremento mínimo demostrable funciona.** Comprometer solo HU-001 y su precondición de seguridad, en lugar de todo el roadmap, permitió pasar de 0 a una entrega completa y probada.
5. **La zona horaria debe estar en la especificación.** Tal como mostró el caso del "cobro fantasma" de la semana 6, exigir fechas con desfase explícito (-05:00) eliminó una fuente clásica de errores entre el entorno local y producción.

## ¿Qué estamos haciendo bien?

1. **Incremento real y verificable:** primera historia completada (HU-001) más la autenticación de dos factores, ambas en `main`, con 139 pruebas automatizadas y 99 % de cobertura en el backend.
2. **Desarrollo guiado por especificaciones:** dos cambios OpenSpec con propuesta, especificación, diseño y tareas, validados en modo estricto y archivados, y una auditoría documentada como evidencia académica.
3. **Seguridad desde el diseño:** Argon2id, TOTP con anti-repetición, cookies `HttpOnly` y `SameSite=Strict`, bloqueo por intentos y roles que se niegan por defecto, todo trazado a RF-11.1 y a RNF-05, RNF-06 y RNF-07.
4. **Arquitectura preparada para crecer:** dominios independientes de FastAPI y de la persistencia, con puertos de repositorio que permiten pasar a PostgreSQL sin tocar las reglas de negocio.
5. **Diseño cuidado:** la paleta de marca en tema claro y oscuro, diseño adaptado al celular con navegación inferior, animaciones que respetan "reducir movimiento" y accesibilidad por teclado.
6. **Transparencia:** los documentos reportan lo que no se hizo (motor, flota, CI) con la misma claridad que lo logrado.

## ¿Qué podemos hacer mejor?

### Personas

- **El trabajo de código se concentró en una persona.** Al corte de la primera emisión (02/10, 10:05, hora de Lima), los primeros 8 commits del Sprint 2 en `main` eran de Alex Zorrilla. El historial consultado el 09/10, antes de esta actualización, contenía 20 commits desde el 29/09: 12 de Alex Zorrilla y 8 de Anco Porras, Jhean Pier Julio; estos últimos son cambios de documentación. No se verifican commits de implementación de los demás roles, por lo que la concentración del conocimiento del código sigue siendo un riesgo.
- **La especialización de roles no se aprovechó:** el responsable de optimización tenía el trabajo más crítico (el motor) y no empezó; el de QA/DevOps no montó la CI.
- **Falta tiempo protegido para aprender el stack** (FastAPI, React, OpenSpec) por parte de quienes aún no lo usan.

### Relaciones

- **El cambio de stack del 18/09 se aplicó sin conversación de equipo** y el líder tuvo que revertirlo después. Las decisiones técnicas deben acordarse antes de tocar `main`.
- **Las revisiones de código no existen todavía:** al no haber *pull requests*, nadie más leyó el código entregado.
- **Falta un canal de seguimiento diario visible** (Daily) que muestre en qué trabaja cada integrante.

### Procesos

- **El flujo de ramas acordado no se aplicó de forma uniforme:** se trabajó directamente sobre `main` y la rama remota `developer` quedó atrás (IMP-010). El estándar queda simplificado a ramas breves `feature/*` desde `main` y PR hacia `main`; no se requiere `develop`.
- **Al corte original, el backlog de Jira no reflejaba todo el trabajo real:** el 02/10 no existía la historia de autenticación; ECO-20 se creó el 09/10 sin estimación aprobada. Ese hallazgo se conserva como histórico. En la actualización del 13:00 se alineó Sprint 2 con ECO-12 y ECO-19, ambas en `Listo`; todavía faltan siete tarjetas y la actualización/estimación formal del roadmap futuro (IMP-008).
- **Las verificaciones extremo a extremo fueron manuales:** se ensayaron a mano en lugar de quedar como prueba automatizada repetible.
- **Pendiente de planificación posterior:** Sprint 2 ya refleja flota en Jira y ECO-12/ECO-19 están terminadas. Jira aún no tiene un Sprint 3 aprobado; el Planning debe estimar y acordar el recorrido de rutas usando la flota ya implementada. La configuración del tablero se normalizó a cuatro columnas en español; sigue pendiente crear una versión de entrega.

### Herramientas

- **Sin integración continua:** las 139 pruebas solo corren en la máquina de quien las ejecuta.
- **La persistencia sigue parcial al corte actual:** pedidos, ubicaciones, vehículos y disponibilidades ya se guardan en PostGIS; las cuentas siguen en archivo local, TOTP no está protegido en reposo y las rutas aún no tienen tablas de aplicación (IMP-011).
- **Las herramientas de desarrollo no están documentadas para todos:** el servidor de Vite conservó una versión vacía de los estilos y hubo que reiniciarlo. Hace falta una guía de solución de problemas en el README.
- **Recursos de diseño incompletos:** falta la tipografía Codec Pro con licencia (IMP-013).

### Acciones a realizar

| # | Acción concreta | Eje | Responsable | Fecha límite | Indicador de éxito |
|---:|---|---|---|---|---|
| A1 | Organizar el Sprint 3 alrededor del flujo propuesto: Planificación asigna pedidos pendientes a vehículos elegibles y revisa una ruta guardada. En el Planning, acordar las historias de interfaz, persistencia de rutas y primera secuencia de paradas; repartirlas por rol, usar la flota ya implementada y comprobar el recorrido integrado. | Personas | Alex Zorrilla | 09/10/2026 (Planning del Sprint 3) | La meta y sus historias están acordadas y estimadas en Jira; el incremento permite completar el flujo y el aporte de cada integrante queda visible en el trabajo integrado. |
| A2 | Sesión de nivelación de 1 hora sobre el stack y el flujo OpenSpec, dictada con el código real del proyecto | Personas | Alex Zorrilla | 12/10/2026 | Los 5 integrantes ejecutan el backend, el frontend y las pruebas en su máquina |
| A3 | Toda decisión técnica que cambie la arquitectura se discute en la reunión del equipo y se registra como ADR en `docs/otros` antes de tocar `main` | Relaciones | Anco Porras, Jhean Pier Julio | Permanente desde el 09/10/2026 | 0 cambios de arquitectura sin ADR |
| A4 | Revisión cruzada obligatoria: cada *pull request* la aprueba un integrante distinto del autor | Relaciones | Jose Luis Isidro Casio | 16/10/2026 | 100 % de PR con al menos una aprobación |
| A5 | Daily asincrónico de 15 minutos en el canal del equipo: qué hice, qué haré y qué me bloquea | Relaciones | Alex Zorrilla | 09/10/2026 | Al menos 4 registros por integrante en la semana |
| A6 | Retirar `developer` como rama de integración; crear ramas breves `feature/*` desde `main`, integrar mediante PR y configurar protección de `main` y CI | Procesos | Jose Luis Isidro Casio | 16/10/2026 | PR revisados hacia `main`; reglas de protección y CI verificadas; ningún cambio funcional entra sin revisión |
| A7 | Registrar en Jira la historia de autenticación y estimar las 7 tarjetas faltantes con *Planning Poker*; actualizar el roadmap | Procesos | Jose Luis Isidro Casio | 09/10/2026 | Backlog completo y estimado; roadmap del Sprint 3 publicado |
| A8 | Convertir el guion de demostración en pruebas extremo a extremo automatizadas (Playwright, previsto en el documento de stack) | Procesos | Jose Luis Isidro Casio | 23/10/2026 | Guion de 12 pasos ejecutándose en CI |
| A9 | Configurar GitHub Actions con las pruebas de backend y frontend, el lint y la compilación en cada PR (EN-006) | Herramientas | Jose Luis Isidro Casio | 16/10/2026 | Pipeline en verde obligatorio para fusionar |
| A10 | Completar EN-005 bajo ECO-21: persistir cuentas, proteger TOTP y guardar rutas con migraciones | Herramientas | Anco Porras, Jhean Pier Julio | 23/10/2026 | ECO-16 guarda pedidos y ubicaciones; la migración `20261009_02` persiste flota. ECO-21 sigue sin estimación ni sprint. Verificar las cuentas y rutas pendientes y añadir sus comprobaciones de integración |
| A11 | Agregar al README una sección de solución de problemas (caché de Vite, contraseña de demostración, puertos) | Herramientas | Jhoanna Hade Vera Zea | 12/10/2026 | Un integrante nuevo levanta la app sin ayuda |
| A12 | Prototipo del motor con OR-Tools y benchmark EN-001 con 50, 100 y 150 pedidos | Procesos | Alexander Daniel Hilario Talavera | 23/10/2026 | Informe de tiempos y factibilidad publicado en `docs/` |

**Seguimiento al 09/10, 13:00, antes de la revisión:** ECO-12 y ECO-19 están `Listo` en Sprint 2. A7 sigue parcial: ECO-20 continúa sin estimación, faltan siete tarjetas y no hay evidencia de *Planning Poker* ni de un Sprint 3 aprobado. Los acuerdos de validación con el docente quedan pendientes de la reunión prevista para las 15:40.

### Seguimiento de acuerdos

El avance de estas acciones se revisa en el Daily y se reporta en el Informe de estado del Sprint 3. Las acciones vinculadas a impedimentos se cierran también en el registro: A6 → IMP-010; A7 → IMP-008; A10 → IMP-011 y ECO-21; A12 → IMP-006.
