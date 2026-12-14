# Nexora

Proyecto local de comercio electrónico y servicios con Next.js, TypeScript, React, Tailwind CSS, Payload CMS y SQLite.

## Desarrollo en Windows

1. Usa una versión de Node compatible con `package.json`.
2. Instala dependencias con `npm install`.
3. Ejecuta `npm run setup` para crear `.env` solo si aún no existe.
4. Genera el mapa del administrador con `npm run generate:importmap`.
5. Inicia el sitio con `npm run dev`.
6. Abre `http://127.0.0.1:3000` y `http://127.0.0.1:3000/admin`.

La aplicación conserva `nexora.db`, el usuario administrador y el catálogo existentes. La migración del ecosistema agrega campos jerárquicos a categorías y nuevas colecciones sin reinicializar las tablas existentes. También crea las categorías, servicios técnicos y soluciones empresariales iniciales que se administran desde Payload.

## Esquema y migraciones

Antes de una modificación de esquema, crea una copia consistente de SQLite y verifica que exista. La actualización inicial de Nexora se respaldó como `nexora.db.pre-nexora-expansion.bak`.

Los cambios locales de desarrollo usan la sincronización de esquema de Payload SQLite. Para generar una migración con la versión instalada:

```powershell
npm run payload:migrate:create -- nombre-del-cambio --skip-empty
```

Para aplicar migraciones pendientes:

```powershell
npm run payload:migrate
```

Payload puede pedir confirmación si la base registra cambios de esquema previos en modo desarrollo. Revisa la migración y el respaldo antes de aceptarla. En producción, el adaptador desactiva la sincronización automática y usa `src/migrations`.

Después de cambiar colecciones o globales, regenera los tipos con `npm run generate:types`.

## Despliegue en Railway

El proyecto usa npm y `package-lock.json`. Configura Railway para ejecutar `npm run build` y `npm run start`. El comando de inicio aplica primero las migraciones pendientes y solo arranca Next.js si todas terminan correctamente; escucha en `0.0.0.0` y usa el puerto `PORT` que Railway asigne.

Añade un volumen persistente, por ejemplo montado en `/data`, y configura estas variables:

| Variable | Valor recomendado |
| --- | --- |
| `DATABASE_URI` | `file:/data/nexora.db` |
| `MEDIA_DIR` | `/data/media` |
| `PAYLOAD_SECRET` | Secreto aleatorio largo y exclusivo para producción |
| `NEXT_PUBLIC_SITE_URL` | URL pública HTTPS del servicio en Railway |

El almacenamiento local de desarrollo sigue usando `nexora.db` y `media/` cuando no se especifican estas variables. Las migraciones crean el esquema en una base vacía y agregan el contenido inicial previsto por el proyecto. El contenido existente de `nexora.db` y `media/` permanece intacto en desarrollo; si también debe publicarse en Railway, copia esos datos al volumen persistente antes del primer inicio de producción. No uses una base SQLite ubicada fuera del volumen persistente.

## Administración

- Categorías, subcategorías, marcas y productos: grupo **Catálogo**.
- Solicitudes y seguimiento técnico: grupo **Operaciones** y **Nexora Tech Support**.
- Soluciones y cotizaciones empresariales: **Nexora Business**.
- Logo, favicon, colores, enlaces, canales y datos empresariales: **Configuración del sitio**.

El menú público utiliza las categorías visibles de Payload. Los formularios de servicio y cotización se validan en el servidor; el seguimiento requiere el número de solicitud y el correo registrado.

El contenido inicial evita precios y condiciones comerciales definitivas. Configura esos datos y los canales de contacto desde el panel antes de publicar la tienda.
