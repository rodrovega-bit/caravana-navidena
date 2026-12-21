// =====================================================================
//  CONFIGURACIÓN — VERSIÓN DE PRUEBA (sin Firebase, sin cuentas)
// =====================================================================
//  Usa un servidor MQTT público y gratuito para enviar la posición en vivo.
//  Sirve para PROBAR. Para el evento real usa la carpeta "caravana-navidena"
//  (con Firebase), porque aquí no hay contraseña: cualquiera que conozca el
//  nombre del canal podría enviar posiciones falsas.

export const PRUEBA = {
  // Servidores públicos (WebSocket seguro). Se usan los dos a la vez: si uno
  // se pone lento o se cae, el mapa sigue recibiendo por el otro.
  brokers: ["wss://broker.hivemq.com:8884/mqtt", "wss://broker.emqx.io:8084/mqtt"],
  // Nombre único del canal: el transmisor y el mapa deben usar el mismo.
  canal: "caravana-cartagena-08325095",
};

// 2) Datos del evento que verá el público
export const EVENTO = {
  titulo: "Caravana Navideña",
  comuna: "Comuna de Cartagena",
  subtitulo: "¡El Viejito Pascuero y sus duendes recorren nuestra comuna!",
  organiza: "Municipalidad de Cartagena · DIDECO",
  // Centro inicial del mapa [latitud, longitud] y zoom
  centro: [-33.5390, -71.6020],
  zoom: 14,
  // Paradas en orden. "via" = calle por la que se llega desde la parada anterior.
  // "frase" = texto que se muestra al llegar.
  // ⚠️ REVISAR lat/lng: clic derecho en Google Maps sobre el lugar exacto → copiar coordenadas.
  paradas: [
    { nombre: "Frontis Municipalidad de Cartagena",   corto: "Partida",       color: "#c62828", frase: "¡Aquí parte la caravana!", via: "", partida: true,
      lat: -33.54721, lng: -71.60380 },  // ✅ OSM: Ilustre Municipalidad de Cartagena (Mariano Casanova 268)
    { nombre: "Av. La Playa con Costanera del Mar",   corto: "La Playa",      color: "#d32f2f", frase: "¡Ya viene el Viejito Pascuero!",                  via: "Av. Costanera del Mar",
      lat: -33.52043, lng: -71.60703 },  // ✅ OSM: cruce Av. La Playa / Av. Costanera del Mar
    { nombre: "Plaza de Costa Azul",                  corto: "Costa Azul",    color: "#2e7d32", frase: "¡Aquí comienza la magia!",                         via: "Av. Costanera del Mar",
      lat: -33.52137, lng: -71.60530 },  // ✅ OSM: Plaza Costa Azul
    { nombre: "Sector Copa de Agua",                  corto: "Copa Agua",     color: "#ef8f00", frase: "¡Ya llegó la alegría a San Sebastián!",           via: "",
      lat: -33.52700, lng: -71.59735 },  // ⚠️ aprox.: confirmar ubicación de la copa de agua
    { nombre: "Cancha José Arellano",                 corto: "J. Arellano",   color: "#1e63c9", frase: "¡Prepara tu mejor sonrisa navideña!",              via: "Av. El Peral (G-986)",
      lat: -33.53847, lng: -71.59972 },  // ⚠️ aprox.: calle José Arellano, confirmar la cancha
    { nombre: "Plaza Bárbara Délano · Villa Internacional de los Poetas", corto: "Los Poetas", color: "#7b3fbf", frase: "¡Saluda a los duendes!",        via: "",
      lat: -33.55790, lng: -71.60690 },  // ⚠️ aprox.: Villa Los Poetas (calle Luis E. Délano), confirmar la plaza
    { nombre: "Plaza de Cartagena",                   corto: "Plaza",         color: "#e0a800", frase: "¡Celebremos juntos la Navidad!",                   via: "",
      lat: -33.54684, lng: -71.60317, final: true },  // ✅ OSM: Plaza Cartagena
  ],
  // Al estar a menos de estos metros de la siguiente parada, se marca como "llegamos"
  metrosLlegada: 70,
  // Si la camioneta no envía posición en este tiempo, se muestra "señal perdida"
  minutosSinSenal: 3,
};

// 3) Ajustes de transmisión (celular de la camioneta)
export const TRANSMISION = {
  segundosEntreEnvios: 1,     // cada cuánto se envía la posición (1 = tiempo real, fluido; 10 o más muestra contador)
  metrosParaRastro: 8,        // distancia mínima entre puntos del recorrido dibujado
  puntosMaxRastro: 800,       // máximo de puntos del recorrido que se muestran
};
