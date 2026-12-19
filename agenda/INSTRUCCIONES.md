# Agenda de actividades: puesta en marcha

La página se aloja en GitHub Pages (https://rodrovega-bit.github.io/caravana-navidena/agenda/) y guarda las actividades en una hoja de Google Sheets.
Este paso se hace una sola vez y toma unos 10 minutos.

## 1. Crear la hoja y el servidor (Google)

1. Entra a https://sheets.google.com con la cuenta de Google que será dueña de los datos y crea una hoja en blanco. Ponle de nombre "Agenda de actividades".
2. En la hoja, abre el menú **Extensiones → Apps Script**.
3. Borra el código que aparece y pega todo el contenido del archivo `apps-script/Codigo.gs`. Guarda con el ícono del disquete.
4. Define la clave de acceso:
   - En el menú de la izquierda, entra a **Configuración del proyecto** (ícono de engranaje).
   - Al final, en **Propiedades del script**, pulsa **Agregar propiedad del script**.
   - Propiedad: `CLAVE`. Valor: la clave que usará el equipo (mínimo 10 caracteres, que no sea fácil de adivinar).
   - Pulsa **Guardar propiedades del script**.
5. Publica el servidor:
   - Arriba a la derecha, pulsa **Implementar → Nueva implementación**.
   - En el engranaje junto a "Seleccionar tipo", elige **Aplicación web**.
   - **Ejecutar como:** Yo. **Quién tiene acceso:** Cualquier persona.
   - Pulsa **Implementar** y autoriza el acceso. Si Google muestra "Google no ha verificado esta app", pulsa **Configuración avanzada → Ir a … (no seguro)**: es tu propio código.
   - Copia la **URL de la aplicación web**, que termina en `/exec`.

"Cualquier persona" permite que la página se conecte al servidor. Los datos siguen protegidos: sin la clave, el servidor no entrega ni modifica nada.

## 2. Conectar la página

En `agenda/index.html`, reemplaza `PEGAR_AQUI_LA_URL_DE_APPS_SCRIPT` por la URL copiada.

## 3. Uso diario

- Abre la dirección de GitHub Pages en el celular o el computador.
- La primera vez, la página pide la clave. Cada dispositivo la recuerda hasta que se pulsa "Cerrar sesión en este dispositivo".
- La agenda se actualiza sola cada 30 segundos y cada vez que se vuelve a la pestaña.
- Todas las actividades quedan también en la hoja "Agenda" de la planilla de Google.

## Cambiar la clave

Edita la propiedad `CLAVE` en Apps Script (paso 1.4). No hace falta volver a implementar. Cada dispositivo pedirá la clave nueva.

## Si cambias el código de Apps Script

Ve a **Implementar → Administrar implementaciones**, edita la implementación (lápiz), elige **Versión: Nueva versión** e implementa. Así la URL no cambia.
