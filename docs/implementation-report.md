# Reporte de implementación frontend

## A. Diagnóstico inicial

El proyecto era una aplicación estática sin dependencias, compuesta por `index.html`, una hoja de estilos y un único `js/app.js`. Los participantes se guardaban directamente desde la interfaz en `djeFair3_regs` y los puntajes en `djeFair3_scores`, ambas claves de `localStorage`. La tabla de líderes leía el arreglo de puntajes, ordenaba solo por puntaje y fecha, y mostraba hasta 25 entradas.

Los principales riesgos eran el acoplamiento directo entre DOM, juego y almacenamiento; documento usado como identificador; documento completo visible; falta de consentimiento; ausencia de recuperación de partida; estado temporal único en memoria; finalización y formularios sin exclusión completa de doble envío; reinicio de datos expuesto públicamente; y falta de modelos para encuesta/premiación. Varias pestañas compartían registros y resultados, pero cada recarga perdía el avance y no existía un identificador de partida por sesión.

## B. Archivos modificados

### Modificados

- `index.html`: consentimiento, enlace secundario, encuesta montada en resultados, vista de seguimiento, filtros, tabla, exportación y diálogo de premio.
- `css/styles.css`: estilos compatibles con la identidad existente para consentimiento, estrellas, tabla, filtros, diálogo y puntos de quiebre.
- `js/app.js`: controlador de interfaz asincrónico, recuperación de partida, validaciones, encuesta accesible, seguimiento, CSV y prevención de doble acción.
- `README.md`: arquitectura, ejecución, pruebas locales, limpieza y pendientes de backend.

### Creados

- `js/config.js`: fuente de datos, URL base y versión/texto central del aviso.
- `js/utils.js`: normalización, enmascaramiento, fechas, ranking e higiene CSV.
- `js/adapters/local-adapter.js`: persistencia temporal encapsulada y migración de claves antiguas.
- `js/adapters/api-adapter.js`: transporte REST listo para la siguiente fase.
- `js/services.js`: servicios de participantes, partidas, encuestas, premios, resultados y preferencias.
- `docs/api-contract.md`: contrato de API futura.
- `docs/implementation-report.md`: este reporte.
- `tests/services.test.js`: pruebas ejecutables sin dependencias externas.

No se eliminaron archivos ni se modificaron preguntas, respuestas, imágenes, temporizadores o umbral de puntuación.

## C. Funcionalidades implementadas

- Enlace discreto “Participantes y resultados”.
- Vista de seguimiento con 15 columnas, contadores, búsquedas, filtros, ordenamientos y estados vacíos.
- Aviso centralizado, versión `1.0`, casilla obligatoria y fecha de aceptación.
- Documento normalizado, validado y enmascarado.
- Encuesta posterior al resultado, estrellas accesibles y comentario obligatorio de 1 a 4.
- Servicios desacoplados, adaptador local y adaptador REST seleccionables por configuración.
- Partidas por `gameSessionId`, avance y temporizador recuperables en `sessionStorage` por pestaña.
- Ranking único: puntaje descendente, tiempo ascendente y finalización ascendente.
- Premio pendiente/entregado con confirmación y fecha temporal.
- CSV UTF-8 temporal con celdas protegidas frente a fórmulas.
- Diseño verificado en escritorio, móvil y horizontal con scroll controlado en tabla.

## D. Pruebas realizadas

| Caso probado | Resultado esperado | Resultado obtenido | Estado |
|---|---|---|---|
| Registro sin nombre/documento | Mensaje por campo | Mensajes correctos y foco | Aprobado |
| Documento con espacios y puntos | Normalización numérica | `10.000 000 01` se registró normalizado | Aprobado |
| Documento con letras | Rechazo comprensible | Se mostró “solo puede contener números” | Aprobado |
| Sin aceptar datos | Registro bloqueado | Mensaje exacto solicitado | Aprobado |
| Doble clic en registro | Un registro y vista estable | Un registro; protección de clic cruzado validada | Aprobado |
| Documento duplicado | Rechazo local | Duplicado detectado incluso con puntos | Aprobado |
| Inicio/cambio de pregunta | Flujo de 3 preguntas | Cambio y puntaje visibles | Aprobado |
| Recarga durante partida | Recuperar avance/tiempo | Pregunta, puntaje y tiempo restante recuperados | Aprobado |
| Finalización repetida | Resultado idempotente | Prueba de servicio conserva el primer resultado | Aprobado |
| 1 estrella sin/con comentario | Bloquear / guardar | Mensaje y agradecimiento correctos | Aprobado |
| 4 estrellas sin/con comentario | Bloquear / guardar | Mensaje y guardado correctos | Aprobado |
| 5 estrellas sin comentario | Guardar | Encuesta guardada | Aprobado |
| Cambio 4→5 y 5→3 | Alternar obligatoriedad | Campo oculto/visible y `aria-required` correcto | Aprobado |
| Comentario solo espacios | Rechazo | Mensaje correcto | Aprobado |
| Doble envío encuesta | Una encuesta y pantalla estable | Botones quedan deshabilitados y agradecimiento visible | Aprobado |
| Teclado en estrellas | Flechas/Home/End | Selección y `aria-checked` actualizados | Aprobado |
| Búsqueda nombre/documento | Coincidencia parcial | Una fila correcta | Aprobado |
| Búsqueda sin coincidencias | Mensaje vacío | Mensaje claro visible | Aprobado |
| Filtros estado/premio | Filtrar filas | Finalizado/Entregado aplicados | Aprobado |
| Ordenamiento | Cambiar criterio | Tiempo seleccionado y filas recalculadas | Aprobado |
| Premio entregado | Confirmar y fechar | Contador actualizado y fecha visible | Aprobado |
| Exportación temporal | Generar CSV | Mensaje de éxito; contenido/higiene verificados por prueba de servicio | Aprobado |
| Tres pestañas | Estados independientes | 0 puntos finalizado, 1 punto/pregunta 2 y sesión finalizada separadas | Aprobado |
| Incógnito y segundo navegador | Tres perfiles reales | El entorno solo ofreció el navegador integrado | No ejecutado |
| Escritorio 1280×720 | Diseño utilizable | Portada y seguimiento sin errores visuales | Aprobado |
| Móvil 390×844 | Controles visibles | Aviso, casilla y botón visibles | Aprobado |
| Horizontal 844×390 | Sin desborde X | Sin desborde; scroll vertical esperado | Aprobado |
| Consola | Sin errores | Sin errores ni advertencias en revisión final | Aprobado |
| Pruebas de servicios | Validaciones/modelos/CSV | 18 verificaciones completadas | Aprobado |

La prueba de tres pestañas demuestra aislamiento local de `sessionStorage`; no sustituye una prueba real de concurrencia entre tres computadores contra el backend.

## E. Pendientes para la fase backend

- Base de datos y persistencia centralizada.
- Validación transaccional de documentos duplicados.
- Autenticación administrativa y autorización por rol.
- Concurrencia entre computadores y bloqueo/idempotencia en servidor.
- Ranking definitivo calculado en backend.
- Exportación centralizada con políticas de acceso.
- Auditoría de entrega/reversión de premios.
- Copias de seguridad, HTTPS y gestión de secretos.
- Registro seguro de errores, monitoreo y trazabilidad.

## F. Instrucciones de ejecución

Consultar `README.md` para ejecución, acceso, pruebas de tres sesiones y limpieza selectiva de datos temporales.
