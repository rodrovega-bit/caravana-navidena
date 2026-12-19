/**
 * Agenda de actividades: servidor en Google Apps Script.
 * Guarda las actividades en la hoja "Agenda" de esta planilla.
 *
 * La clave de acceso se guarda en: Configuración del proyecto > Propiedades del script
 * con el nombre CLAVE. Nunca la escribas en este archivo.
 */

const HOJA = 'Agenda';
const COLUMNAS = ['id', 'fecha', 'hora', 'actividad', 'lugar', 'solicitante', 'creado', 'modificado'];

function doPost(e) {
  let pedido;
  try {
    pedido = JSON.parse(e.postData.contents);
  } catch (err) {
    return respuesta({ ok: false, error: 'Pedido inválido' });
  }

  const clave = PropertiesService.getScriptProperties().getProperty('CLAVE');
  if (!clave) return respuesta({ ok: false, error: 'Falta configurar la propiedad CLAVE en Apps Script' });
  if (String(pedido.clave || '') !== clave) return respuesta({ ok: false, code: 'clave', error: 'Clave incorrecta' });

  try {
    switch (pedido.accion) {
      case 'listar':
        return respuesta({ ok: true, registros: listar() });
      case 'guardar':
        return conBloqueo(() => guardar(pedido.id, pedido.registro));
      case 'borrar':
        return conBloqueo(() => borrar(pedido.id));
      default:
        return respuesta({ ok: false, error: 'Acción desconocida' });
    }
  } catch (err) {
    return respuesta({ ok: false, error: String(err && err.message || err) });
  }
}

function doGet() {
  return respuesta({ ok: true, mensaje: 'Servidor de la agenda funcionando' });
}

function hoja() {
  const libro = SpreadsheetApp.getActiveSpreadsheet();
  let h = libro.getSheetByName(HOJA);
  if (!h) {
    h = libro.insertSheet(HOJA);
    h.getRange(1, 1, 1, COLUMNAS.length).setValues([COLUMNAS]).setFontWeight('bold');
    h.setFrozenRows(1);
    // Todo como texto, para que Sheets no convierta fechas ni horas
    h.getRange('A:H').setNumberFormat('@');
  }
  return h;
}

function texto(v) {
  if (v instanceof Date) return Utilities.formatDate(v, Session.getScriptTimeZone(), 'yyyy-MM-dd');
  return String(v == null ? '' : v).replace(/^'(?==)/, '');
}

function listar() {
  const h = hoja();
  const n = h.getLastRow() - 1;
  if (n < 1) return [];
  return h.getRange(2, 1, n, COLUMNAS.length).getValues()
    .filter(f => f[0])
    .map(f => ({
      id: texto(f[0]), fecha: texto(f[1]), hora: texto(f[2]).slice(0, 5),
      actividad: texto(f[3]), lugar: texto(f[4]), solicitante: texto(f[5]), creado: Number(f[6]) || 0
    }));
}

function limpio(v, max) {
  return String(v == null ? '' : v).slice(0, max);
}

function guardar(id, r) {
  id = limpio(id, 40);
  if (!id || !r) throw new Error('Datos incompletos');
  if (!/^\d{4}-\d{2}-\d{2}$/.test(r.fecha) || !/^\d{2}:\d{2}$/.test(r.hora)) throw new Error('Fecha u hora inválida');
  const fila = [id, r.fecha, r.hora, limpio(r.actividad, 300), limpio(r.lugar, 200), limpio(r.solicitante, 200),
    String(Number(r.creado) || Date.now()), new Date().toISOString()];
  // Evita que un texto que empiece con = se interprete como fórmula
  for (let i = 3; i <= 5; i++) if (/^=/.test(fila[i])) fila[i] = "'" + fila[i];
  const h = hoja();
  const pos = buscar(h, id);
  if (pos) h.getRange(pos, 1, 1, COLUMNAS.length).setValues([fila]);
  else h.appendRow(fila);
  return respuesta({ ok: true });
}

function borrar(id) {
  const h = hoja();
  const pos = buscar(h, limpio(id, 40));
  if (pos) h.deleteRow(pos);
  return respuesta({ ok: true });
}

function buscar(h, id) {
  const n = h.getLastRow() - 1;
  if (n < 1) return 0;
  const ids = h.getRange(2, 1, n, 1).getValues();
  for (let i = 0; i < ids.length; i++) if (String(ids[i][0]) === id) return i + 2;
  return 0;
}

function conBloqueo(fn) {
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try { return fn(); } finally { lock.releaseLock(); }
}

function respuesta(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
