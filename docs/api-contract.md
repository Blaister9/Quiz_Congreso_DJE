# Contrato propuesto de API REST

Este documento define el contrato que el adaptador `js/adapters/api-adapter.js` consumirá en la fase de servidor. No representa un backend ya implementado. Todas las fechas usan ISO 8601 en UTC, los identificadores son opacos y los documentos se transmiten únicamente sobre HTTPS.

## Convenciones

- Base URL: `/api` (configurable en `js/config.js`).
- Contenido: `application/json`, excepto la exportación CSV.
- Autenticación: sesión administrativa segura por definir en el backend; nunca credenciales embebidas en JavaScript.
- Errores JSON: `{ "code": "DOCUMENT_DUPLICATE", "message": "Mensaje apto para usuario", "field": "documentNumber" }`.
- El servidor valida de nuevo todos los campos, duplicados, autorización, ranking y transiciones de estado.

## POST /api/participants

Propósito: registrar un participante.

Solicitud obligatoria:

```json
{
  "name": "Participante",
  "documentNumber": "1234567890",
  "dataPolicyAccepted": true,
  "dataPolicyAcceptedAt": "2026-07-21T20:10:00.000Z",
  "dataPolicyVersion": "1.0"
}
```

Respuesta `201`: modelo de participante con `id`, `registeredAt` y `status` generados por el servidor. Errores: `400` campos inválidos o consentimiento ausente, `409 DOCUMENT_DUPLICATE`, `422` versión de aviso no aceptada y `500` error controlado.

## POST /api/participant-lookups

Propósito: resolver el ingreso exacto por documento o nombre sin incluir el documento en la URL.

```json
{ "lookup": "1234567890" }
```

`lookup` es obligatorio. Respuesta `200`: arreglo con cero, una o varias coincidencias exactas; cuando hay homónimos, el cliente solicita documento. Errores: `400`, `404` y `500`. El servidor no debe escribir el documento completo en logs.

## POST /api/game-sessions

Propósito: crear una partida independiente.

```json
{ "participantId": "participant-id" }
```

`participantId` es obligatorio. Respuesta `201`: partida con `id`, `startedAt`, valores de puntaje en cero y `status: "in_progress"`, todos generados o validados por el servidor. Errores: `404 PARTICIPANT_NOT_FOUND`, `409 GAME_ALREADY_FINISHED`, `422` estado incompatible y `500`.

## PATCH /api/game-sessions/:id/progress

Propósito: guardar el avance recuperable de una partida.

```json
{
  "selectedCategories": [0, 1],
  "questionIndex": 1,
  "score": 1,
  "answers": [{ "questionIndex": 0, "answer": true, "correct": true }],
  "questionDeadlineAt": "2026-07-21T20:11:20.000Z"
}
```

`:id`, `questionIndex`, `score` y el conjunto de respuestas son obligatorios según el estado. Respuesta `200`: partida/progreso actualizado con `updatedAt` del servidor. Errores: `400`, `404 SESSION_NOT_FOUND`, `409 GAME_ALREADY_FINISHED`, `422` progreso inconsistente y `500`.

## POST /api/game-sessions/:id/finish

Propósito: finalizar una sola vez y calcular el resultado definitivo.

```json
{
  "score": 2,
  "correctAnswers": 2,
  "incorrectAnswers": 1,
  "categories": ["Dirección A", "Dirección B"]
}
```

Respuesta `200`: partida finalizada con `finishedAt`, `totalTime`, puntaje validado y `status: "finished"`. El servidor genera las fechas, recalcula o verifica puntaje/tiempo y crea la premiación pendiente cuando corresponda. La operación debe ser idempotente. Errores: `404`, `409`, `422` y `500`.

## POST /api/surveys

Propósito: guardar una encuesta por partida.

```json
{
  "participantId": "participant-id",
  "gameSessionId": "game-id",
  "rating": 4,
  "improvementComment": "Sugerencia concreta"
}
```

Todos los campos salvo `improvementComment` son obligatorios; el comentario es obligatorio cuando `rating` está entre 1 y 4. Respuesta `201`: encuesta con `id`, `answeredAt` y estado de recepción generados por servidor. Errores: `400`, `404`, `409 SURVEY_DUPLICATE`, `422 COMMENT_REQUIRED` y `500`.

## GET /api/admin/participants

Propósito: consultar participantes para seguimiento autorizado. Aceptará en el backend parámetros de paginación, búsqueda y filtros. Respuesta `200`: colección paginada con documentos enmascarados por defecto. Errores: `401`, `403` y `500`.

## GET /api/admin/results

Propósito: devolver participantes, partida, encuesta, premio y posición con una estructura equivalente a:

```json
{
  "participant": {},
  "game": {},
  "survey": null,
  "prize": null,
  "position": null
}
```

Respuesta `200`: colección paginada. El servidor calcula el ranking por mayor puntaje, menor tiempo y finalización más temprana. Errores: `401`, `403` y `500`.

## PATCH /api/admin/prizes/:id

Propósito: cambiar una premiación entre `pending` y `delivered`.

```json
{ "status": "delivered" }
```

Respuesta `200`: premiación actualizada; el servidor genera `deliveredAt`, usuario auditor y registro de auditoría. La transición repetida debe ser idempotente. Errores: `400`, `401`, `403`, `404 PRIZE_NOT_FOUND`, `409` transición inválida y `500`.

## GET /api/admin/export

Propósito: generar la exportación definitiva y centralizada.

Respuesta `200`: `text/csv; charset=utf-8` con `Content-Disposition` y nombre fechado. El servidor aplica permisos, enmascaramiento/autorización de datos, neutralización de fórmulas y auditoría. Errores: `401`, `403`, `422` filtros inválidos y `500`.

> La exportación definitiva y centralizada se implementará desde el backend.
