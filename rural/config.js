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
  centro: [-33.5250, -71.4900],
  zoom: 13,
  // Paradas en orden. "via" = calle por la que se llega desde la parada anterior.
  // "frase" = texto que se muestra al llegar.
  // ⚠️ REVISAR lat/lng: clic derecho en Google Maps sobre el lugar exacto → copiar coordenadas.
  // Sin paradas: el mapa muestra solo el recorrido de la caravana.
  paradas: [],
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
