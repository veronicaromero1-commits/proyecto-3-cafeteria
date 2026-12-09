# proyecto-cafeteria-movil

Proyecto de evaluación con temática de cafetería: backend en Express con filtrado `GET` por querystring, variable configurable de Ngrok, servicio HTTP en Angular, persistencia de nombre de usuario con `ApplicationSettings` y gestión reactiva con Redux para "Leer ahora".

## Estructura
- `backend/server.js`: endpoint `GET /menu?q=...` con filtrado por querystring.
- `mobile-app/src/app/config/app.config.ts`: variable `NGROK_URL` para conectar con el API en Express.
- `mobile-app/src/app/services/menu.service.ts`: servicio de Angular que realiza la consulta HTTP.
- `mobile-app/src/app/services/settings.service.ts` y `pages/settings.component.ts`: lectura y guardado persistente del nombre de usuario.
- `mobile-app/src/app/pages/search-catalog.component.ts` y `pages/favorites.component.ts`: búsqueda, favoritos y acción "Leer ahora" hacia Redux.
- `mobile-app/src/app/store/order.store.ts` y `pages/home.component.ts`: store de Redux y vista principal reactiva con selector.
- 
