# 🧪 Versión de PRUEBA — ver en vivo dónde voy

Esta carpeta **no necesita Firebase ni cuentas**. Usa un servidor público y gratuito de
mensajes en tiempo real (MQTT de HiveMQ) para pasar tu ubicación al mapa.

| Archivo | Para qué |
|---|---|
| `transmitir.html` | Lo abres **tú** en tu celular: envía tu GPS |
| `index.html` | El **mapa** que ven los demás (el mismo diseño de la caravana) |
| `config.js` | Paradas y nombre del canal (ya viene listo) |

## 1. Subirla a internet (2 minutos, gratis)

El GPS del celular solo funciona en páginas con **https**, así que hay que publicarla:

1. Desde un **computador**, entra a <https://app.netlify.com/drop>
2. Arrastra la carpeta **`caravana-prueba`** completa a la página.
3. Netlify te da un link, por ejemplo `https://algo-raro-123.netlify.app`.
   Crea una cuenta gratis (o entra con Google) para que el sitio no se borre y puedas
   cambiarle el nombre (*Site configuration → Change site name*).

## 2. Transmitir

1. En tu celular abre `https://TU-LINK/transmitir.html` (en Chrome o Safari).
2. Pulsa **▶ Iniciar transmisión** y **acepta el permiso de ubicación**.
3. Revisa que diga **Servidor: Conectado** y **Transmisión: Transmitiendo**.
4. Pulsa **Enviar link por WhatsApp** para mandar el mapa a quien quieras.
5. Deja la página **abierta y con la pantalla encendida** mientras te mueves.

## 3. Ver el mapa

Cualquiera abre `https://TU-LINK/` y ve el trineo 🛷 moverse en vivo, con tu recorrido,
el estado (En ruta / En pausa…) y la tarjeta de "Próxima parada".
Si pasas a menos de 70 m de la siguiente parada, se marca sola como "llegamos".

## Si algo falla

- **"Servidor: Reconectando…" todo el rato**: el servidor público puede estar caído o bloqueado
  en esa red. En `config.js` cambia `broker` por `"wss://broker.emqx.io:8084/mqtt"` y vuelve a subir la carpeta.
- **No pide permiso de ubicación**: revisa que el link empiece con `https://` y que el navegador
  tenga permiso de ubicación en los ajustes del celular.

## ⚠️ Importante

Esta versión es **solo para probar**. No tiene contraseña: alguien que descubra el nombre del
canal (`canal` en `config.js`) podría enviar posiciones falsas, y el servidor público no
garantiza funcionar siempre. **Para el día del evento usa la carpeta `caravana-navidena`
con Firebase.**
