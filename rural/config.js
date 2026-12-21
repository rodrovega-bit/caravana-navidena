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
  canal: "caravana-cartagena-08325095-rural",
};

// 2) Datos del evento que verá el público
export const EVENTO = {
  titulo: "Caravana Rural",
  comuna: "Comuna de Cartagena",
  subtitulo: "¡La magia de la Navidad recorre nuestra comuna de Campo a Mar! · 21 de diciembre, 19:30 horas",
  organiza: "Municipalidad de Cartagena · DIDECO",
  // Centro inicial del mapa [latitud, longitud] y zoom
  centro: [-33.5200, -71.4600],
  zoom: 12,
  // Paradas en orden. "via" = calle por la que se llega desde la parada anterior.
  // "frase" = texto que se muestra al llegar.
  // ⚠️ REVISAR lat/lng: clic derecho en Google Maps sobre el lugar exacto → copiar coordenadas.
  paradas: [
    { nombre: "Cajón de la Magdalena",  corto: "Partida",      color: "#c62828", frase: "¡Bienvenidos al Cajón de la Magdalena! · 19:30 horas", via: "", partida: true,
      lat: -33.49852, lng: -71.37803 },  // OSM: localidad Cajón de la Magdalena (punto aprox. del caserío)
    { nombre: "Quillaycillo",           corto: "Quillaycillo", color: "#2e7d32", frase: "¡Ya viene el Viejito Pascuero!",          via: "",
      lat: -33.49665, lng: -71.50540 },  // OSM: localidad Quillaicillo (punto aprox.)
    { nombre: "El Turco",               corto: "El Turco",     color: "#ef8f00", frase: "¡Bienvenidos a El Turco!",                via: "",
      lat: -33.54676, lng: -71.47699 },  // OSM: localidad El Turco (junto a Escuela San Francisco)
    { nombre: "Lo Zárate",              corto: "Lo Zárate",    color: "#1e63c9", frase: "¡Prepara tu mejor sonrisa navideña!",     via: "",
      lat: -33.52923, lng: -71.52089 },  // OSM: localidad Lo Zárate (punto aprox.)
    { nombre: "Plaza Lo Abarca",        corto: "Lo Abarca",    color: "#e0a800", frase: "¡Celebremos juntos la Navidad!",          via: "", final: true,
      lat: -33.52085, lng: -71.54212 },  // ✅ OSM: Plaza Lo Abarca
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
