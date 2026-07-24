# Quiz Feria de Servicios 2026

Aplicación frontend estática de la Agencia Nacional de Defensa Jurídica del Estado. Conserva la portada, identidad visual, banco de preguntas, selección de direcciones, tres preguntas aleatorias, temporizador de 20 segundos y puntuación existente.

## Ejecutar

No requiere instalar dependencias. Puede abrirse `index.html` directamente, aunque para pruebas consistentes se recomienda un servidor local:

```powershell
python -m http.server 4173 --bind 127.0.0.1
```

Abrir `http://127.0.0.1:4173/`. Si Python no está disponible, puede usarse cualquier servidor HTTP estático equivalente.

## Arquitectura

```text
Interfaz (index.html + js/app.js)
  ↓
Servicios (js/services.js)
  ↓
Adaptador seleccionado en js/config.js
  ├─ local-adapter.js  (fase actual)
  └─ api-adapter.js    (fase backend)
```

`js/app.js` no accede a `localStorage` ni `sessionStorage`. El adaptador local conserva colecciones normalizadas de participantes, partidas, encuestas y premios en `localStorage`; el avance activo se guarda por `gameSessionId` en `sessionStorage`, aislado por pestaña. Las claves históricas se migran una sola vez y permanecen intactas.

Para usar la API futura, cambiar en `js/config.js`:

```javascript
dataSource: "api"
```

La URL base se define únicamente como `apiBaseUrl: "/api"`. Las pantallas no requieren cambios. Los endpoints y responsabilidades del servidor están en `docs/api-contract.md`.

## Flujos

- Registro con nombre, documento numérico normalizado y consentimiento versionado obligatorio.
- Ingreso por documento o coincidencia exacta de nombre.
- Partida recuperable tras recarga y aislada por pestaña.
- Encuesta accesible de 1 a 5 estrellas después de finalizar.
- Vista “Participantes y resultados” desde el enlace secundario de la portada.
- Documento enmascarado, filtros, ranking, premiación y CSV temporal.

La vista de seguimiento no está protegida en esta fase. La autenticación y autorización administrativas dependen del backend.

## Probar tres sesiones locales

1. Abrir una ventana normal, una ventana privada y un segundo navegador o perfil.
2. Abrir la misma URL en las tres sesiones.
3. Registrar participantes ficticios diferentes y aceptar el aviso.
4. Iniciar una partida distinta en cada sesión.
5. Avanzar preguntas a ritmos diferentes y recargar una sesión.
6. Confirmar que nombres, pregunta, temporizador, puntaje, resultado y encuesta no se mezclan.
7. Consultar “Participantes y resultados” para comprobar los registros compartidos solo cuando las sesiones pertenecen al mismo origen/perfil local.

Esta prueba local no sustituye concurrencia entre tres equipos conectados a un backend y base de datos centralizados.

## Pruebas automatizadas

No requieren paquetes externos:

```powershell
node tests/services.test.js
```

El reporte de pruebas manuales ejecutadas está en `docs/implementation-report.md`.

## Limpiar solo datos temporales de desarrollo

Desde la consola de desarrollo de la aplicación, ejecutar:

```javascript
await AppServices.developmentService.clearTemporaryData();
location.reload();
```

Esta acción elimina únicamente las colecciones con prefijo `djeQuiz:v1` y la sesión activa del adaptador local. No existe un botón público de borrado. Para volver a migrar datos históricos, elimine por separado las claves antiguas solo si comprende su impacto.

## Pendientes del servidor

Base de datos, duplicados transaccionales, autenticación/autorización, concurrencia real, ranking definitivo, exportación centralizada, auditoría de premios, copias de seguridad, HTTPS y observabilidad.

> La exportación definitiva y centralizada se implementará desde el backend.
