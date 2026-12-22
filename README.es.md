<div align="center">

# Instagram Followers Control Panel by Maslyon

[English](README.md) · [Türkçe](README.tr.md) · [Deutsch](README.de.md) · [Français](README.fr.md) · **Español** · [中文](README.zh.md) · [Русский](README.ru.md)

![License: MIT](https://img.shields.io/badge/license-MIT-e1306c) ![Version](https://img.shields.io/badge/version-2.0.0-8a3ab9) ![Chrome extension](https://img.shields.io/badge/Chrome-Manifest%20V3-f9a03f) ![Languages](https://img.shields.io/badge/languages-7-1f883d) ![No tracking](https://img.shields.io/badge/tracking-none-555)

</div>

Extensión de Chrome gratuita y de código abierto para ver **quién no te sigue de vuelta en Instagram**, saber **quién te dejó de seguir**, encontrar a tus fans y dejar de seguir de forma segura. Tus datos se quedan contigo.

<p align="center"><a href="https://github.com/Maslyon/instagram-followers-control-panel/archive/refs/heads/main.zip"><b>⬇ Haz clic aquí para descargar la extensión (ZIP)</b></a></p>

<p align="center"><img src="docs/images/panel-overview.png" alt="Instagram Followers Control Panel by Maslyon" width="380"></p>

<sub>Las capturas usan cuentas de demostración ficticias (`sample_user_001`, ...). No se muestra ninguna cuenta real de Instagram.</sub>

## De un vistazo

- **Sin respuesta**: cuentas que sigues y que no te siguen, con búsqueda, filtros y copia en un clic
- **Quién te dejó de seguir**: compara cada análisis con el anterior y lista seguidores perdidos, seguidores nuevos y cuentas desaparecidas
- **Otras cuentas**: escribe un nombre de usuario para analizar otra cuenta, guardar sus análisis por separado y ver qué cambió la próxima vez
- **Dejar de seguir con seguridad**: lo hace cuenta por cuenta con pausas aleatorias y se detiene solo si Instagram pone freno
- **Privado por diseño**: todo se queda en tu navegador, sin servidor, sin rastreo, sin anuncios
- **7 idiomas**: English, Türkçe, Deutsch, Français, Español, 中文, Русский
- **Código abierto (MIT)**: sin compilación, sin código minificado, cada línea es legible

## Novedades de la versión 2.0

- **Analizar otras cuentas**: escribe un nombre de usuario o pega un enlace de perfil para ver quién no sigue de vuelta a esa cuenta, sus fans y sus cambios
- **Historial separado por cuenta**: cada cuenta conserva sus propios análisis, y el siguiente muestra los seguidores nuevos y perdidos
- **Nueva pantalla de inicio**: tu cuenta y las demás cuentas analizadas, con sus últimas cifras, en un solo lugar
- **Listas completas**: las listas de seguidos de más de una página ya no omiten cuentas. Si una lista no se puede leer entera, no se guarda nada y el panel te avisa
- **Mensajes claros** para cuentas que no existen, son privadas o son demasiado grandes para analizarlas
- **Más seguro**: dejar de seguir solo está disponible en tu propia cuenta
- **Exportar y eliminar todos los datos** ahora abarcan todas las cuentas

**Actualizar desde 1.x:** tus análisis guardados se conservan si sustituyes los archivos en la misma carpeta y recargas la extensión. Las listas de seguidos guardadas antes de la 1.0.3 pueden estar incompletas, así que la primera comparación puede mostrar por error cuentas como recién seguidas.

Lista completa: [CHANGELOG](CHANGELOG.md) (en inglés)

## Instalación (paso a paso)

La extensión se instala desde una carpeta (no hace falta cuenta de Chrome Web Store). Lleva aproximadamente un minuto.

### 1. Descarga el código

[**Haz clic aquí para descargar el ZIP**](https://github.com/Maslyon/instagram-followers-control-panel/archive/refs/heads/main.zip). También puedes abrir la página del repositorio, pulsar **Code** y luego **Download ZIP**. Descomprímelo en un lugar donde lo vayas a conservar, por ejemplo la carpeta Documentos.

<p align="center"><img src="docs/images/install-step1.png" alt="Paso 1: descargar el ZIP desde GitHub" width="760"></p>

### 2. Abre las extensiones de Chrome y activa el modo de desarrollador

Escribe `chrome://extensions` en la barra de direcciones y pulsa Enter. Activa el **Modo de desarrollador** arriba a la derecha.

<p align="center"><img src="docs/images/install-step2.png" alt="Paso 2: activar el modo de desarrollador en chrome://extensions" width="760"></p>

### 3. Carga la carpeta de la extensión

Pulsa **Cargar descomprimida** y elige la carpeta descomprimida, la que contiene `manifest.json`. La tarjeta de la extensión aparece en la lista.

<p align="center"><img src="docs/images/install-step3.png" alt="Paso 3: pulsar Cargar descomprimida" width="760"></p>

### 4. Fíjala y abre el panel en Instagram

Abre instagram.com e inicia sesión. Pulsa el icono del puzle, fija la extensión, haz clic en ella y pulsa **Abrir panel**. Para el primer análisis, pulsa **Analizar ahora**.

<p align="center"><img src="docs/images/install-step4.png" alt="Paso 4: fijar la extensión y abrir el panel" width="760"></p>

No borres ni muevas la carpeta tras la instalación: Chrome ejecuta la extensión desde ahí. Otros navegadores Chromium (Edge, Brave, Opera) deberían funcionar igual, pero solo se ha probado Chrome.

### Actualizar y desinstalar

Para actualizar, [descarga el nuevo ZIP](https://github.com/Maslyon/instagram-followers-control-panel/archive/refs/heads/main.zip), sustituye el contenido de la carpeta antigua y pulsa el botón de recargar en la tarjeta de la extensión en `chrome://extensions`. Para desinstalar, pulsa **Quitar** en esa tarjeta. También se borran los registros guardados.

## Funciones

### Iniciar un análisis

La pantalla de inicio muestra tu cuenta y las demás cuentas analizadas. Pulsa **Analizar ahora** la primera vez y **Analizar** en una tarjeta después. Se leen y comparan las listas de seguidos y seguidores. No cambia nada en tu cuenta durante el análisis.

<p align="center"><img src="docs/images/panel-welcome.png" alt="Pantalla de inicio con un campo de nombre de usuario, tu cuenta y otras cuentas analizadas" width="340"></p>

### Consultar otra cuenta

Escribe un nombre de usuario y pulsa **Analizar**. La cuenta se añade a **Otras cuentas** y sus análisis se guardan por separado. Vuelve a analizarla otro día para ver seguidores nuevos y perdidos. Puedes analizar cuentas públicas y cuentas privadas que sigues.

<p align="center"><img src="docs/images/panel-account.png" alt="Resumen de otra cuenta con sus propias cifras, gráfico y cambios" width="340"></p>

### Resumen

Seguidores, seguidos y mutuos, un gráfico en el tiempo y las cifras importantes de un vistazo.

<p align="center"><img src="docs/images/panel-overview.png" alt="Pestaña Resumen con seguidores, seguidos, mutuos y gráfico en el tiempo" width="340"></p>

### Sin respuesta

Busca, filtra por verificadas, privadas o sin foto de perfil, **oculta** las cuentas que no te interesan, **copia** usuarios o selecciona cuentas para dejar de seguir. La pestaña **Fans** muestra la lista contraria: cuentas que te siguen y tú no sigues.

<p align="center"><img src="docs/images/panel-nonfollowers.png" alt="Lista de cuentas que no te siguen de vuelta, con búsqueda y filtros" width="340"></p>

### Dejar de seguir con seguridad

Selecciona cuentas y pulsa **Dejar de seguir**. Las cuentas se procesan una a una con pausas aleatorias cortas. Si Instagram informa de un límite de solicitudes o una verificación de seguridad, el proceso se detiene solo y te dice por qué.

<p align="center"><img src="docs/images/panel-unfollow.png" alt="Cuadro de confirmación antes de dejar de seguir las cuentas seleccionadas" width="340"></p>

### Cambios entre análisis

Mira quién te dejó de seguir, tus seguidores nuevos, las cuentas desaparecidas de tus seguidos y las que empezaste a seguir. Las cuentas que ya no se encuentran se marcan, pues pueden estar desactivadas, eliminadas o haberte bloqueado.

<p align="center"><img src="docs/images/panel-changes.png" alt="Pestaña Cambios: te dejaron de seguir, seguidores nuevos, desaparecidas, nuevas seguidas" width="340"></p>

### Historial

Cada análisis se guarda con su fecha. El gráfico y la tabla muestran cómo evolucionan tus cifras.

<p align="center"><img src="docs/images/panel-history.png" alt="Pestaña Historial con gráfico y tabla de todos los análisis" width="340"></p>

### Ventana de la barra de herramientas

Un resumen rápido desde la barra de herramientas y un botón que abre el panel con un clic.

<p align="center"><img src="docs/images/popup.png" alt="Ventana de la barra de herramientas con las últimas cifras y botón Abrir panel" width="260"></p>

### Perfiles de velocidad y ajustes

Elige **Seguro**, **Equilibrado** (predeterminado) o **Rápido**. Los tiempos avanzados se ajustan uno por uno.

<p align="center"><img src="docs/images/panel-settings.png" alt="Ajustes de velocidad con los perfiles Seguro, Equilibrado y Rápido" width="340"></p>

### 7 idiomas

Cambia de idioma desde la cabecera del panel o la página de ajustes. El inglés es el predeterminado.

<p align="center"><img src="docs/images/panel-language.png" alt="Selector de idioma con siete idiomas" width="340"></p>

### Página de ajustes

Exporta tu historial de análisis como JSON, impórtalo en otro ordenador, elimina análisis sueltos o borra todo.

<p align="center"><img src="docs/images/settings-page.png" alt="Página de ajustes: velocidad, idioma, historial, exportar e importar, privacidad" width="560"></p>

### Perfiles de velocidad

| Perfil | Retraso de análisis | Retraso al dejar de seguir | Pausa | Límite por ejecución |
|---|---|---|---|---|
| Seguro | 0,6-1,2 s | 6-10 s | 90 s cada 8 acciones | 60 |
| **Equilibrado** (predeterminado) | 0,4-0,9 s | 4-8 s | 60 s cada 10 acciones | 100 |
| Rápido | 0,25-0,5 s | 2,5-5 s | 45 s cada 15 acciones | 150 |

Los perfiles rápidos aumentan la probabilidad de que Instagram limite temporalmente tu cuenta.

## Privacidad y seguridad

- Sin servidor: la extensión no tiene ninguno
- Todos los registros permanecen en tu dispositivo, en el almacenamiento de extensiones de Chrome
- Sin código de analítica, rastreo ni publicidad; no se sube nada
- Las únicas solicitudes de red van a `instagram.com`, con la sesión que ya tienes abierta
- Tu contraseña nunca se pide, se lee ni se guarda
- Los únicos permisos solicitados son `storage`, `unlimitedStorage` y `https://www.instagram.com/*`
- Sin código minificado u ofuscado, nada se carga desde fuera, sin compilación

## Preguntas frecuentes

<details>
<summary><b>¿Es seguro? ¿Pueden bloquear mi cuenta?</b></summary>

La extensión solo habla con instagram.com mediante tu propia sesión abierta y espacia sus solicitudes. Aun así, Instagram puede limitar cuentas que hacen muchas acciones rápido: usa el perfil **Equilibrado** o **Seguro** y evita dejar de seguir a cientos de cuentas en un día. Ninguna herramienta puede prometer riesgo cero.

</details>

<details>
<summary><b>¿Necesita mi contraseña?</b></summary>

No. Nunca pide, lee ni guarda tu contraseña. Funciona dentro de la pestaña de Instagram donde ya has iniciado sesión.

</details>

<details>
<summary><b>¿Dónde se guardan mis datos?</b></summary>

Solo en el almacenamiento de extensiones de tu navegador, en tu dispositivo. No se envía nada a ningún servidor. Puedes exportarlos o borrarlos en los ajustes.

</details>

<details>
<summary><b>¿Es gratis? ¿Es de código abierto?</b></summary>

Sí. Es gratuita y de código abierto bajo la licencia MIT.

</details>

<details>
<summary><b>¿Por qué no está en la Chrome Web Store?</b></summary>

Se instala desde la carpeta de código fuente para que puedas leer exactamente lo que se ejecuta. Una versión para la Web Store está en la hoja de ruta.

</details>

<details>
<summary><b>¿Por qué «Cambios» está vacío tras el primer análisis?</b></summary>

Los cambios comparan un análisis con el anterior, así que hacen falta al menos dos. Analiza de nuevo más tarde y las listas se llenarán.

</details>

<details>
<summary><b>¿Qué significa «No encontrada» en una cuenta?</b></summary>

Instagram ya no devuelve ese perfil. La cuenta puede estar desactivada, eliminada o haberte bloqueado. Instagram no permite distinguirlo.

</details>

<details>
<summary><b>¿Funciona con cuentas privadas?</b></summary>

Sí. Las cuentas privadas que sigues aparecen con la etiqueta Privada. Para analizar una cuenta privada en sí debes seguirla; de lo contrario Instagram devuelve una lista vacía y no se guarda nada. Las cuentas muy grandes tampoco se pueden analizar, porque Instagram solo muestra una pequeña parte de su lista.

</details>

<details>
<summary><b>¿Cuánto tarda un análisis?</b></summary>

Depende de cuántas cuentas sigues y del perfil de velocidad. En cuentas grandes puede tardar unos minutos porque las solicitudes se espacian a propósito.

</details>

<details>
<summary><b>¿Puedo usarla en el móvil?</b></summary>

No. Es una extensión de Chrome para escritorio.

</details>

<details>
<summary><b>¿Funciona en Edge, Brave o Firefox?</b></summary>

Los navegadores Chromium (Edge, Brave, Opera) deberían funcionar, pero no se han probado. Firefox aún no es compatible.

</details>

<details>
<summary><b>¿Está afiliada a Instagram o Meta?</b></summary>

No. Es un proyecto independiente.

</details>

<details>
<summary><b>¿Cómo añado o corrijo una traducción?</b></summary>

Las traducciones están en `lib/lang/`. Copia un archivo existente, traduce los textos y abre un pull request. Consulta CONTRIBUTING.md.

</details>

## Solución de problemas

- **El panel no se abre**: Recarga la pestaña de Instagram (F5) tras instalar o actualizar la extensión y pulsa **Abrir panel** de nuevo.
- **Dejar de seguir no hace nada o se detiene**: Puede que Instagram haya limitado la sesión. Espera un rato, cambia al perfil **Seguro** y prueba con menos cuentas. Si sigue fallando, abre un issue: Instagram cambia su API web de vez en cuando.
- **Un análisis no devuelve nada o parece muy pequeño**: En ese caso el análisis no se guarda, así que tu historial queda intacto. Recarga instagram.com, comprueba que has iniciado sesión y analiza de nuevo.
- **Las cifras parecen incorrectas en cuentas grandes**: Analiza de nuevo más tarde; si Instagram frenó el primer intento, el resultado incompleto se descarta.

## Ideas para la hoja de ruta

- Publicar en la Chrome Web Store
- Versión para Firefox
- Exportar todo el historial a CSV
- Lista protegida «nunca dejar de seguir»
- Tema claro
- Pruebas automáticas y CI
- Más idiomas (se aceptan pull requests)

## Contribuir

Las contribuciones son bienvenidas: informes de errores, ideas, traducciones y pull requests. Lee primero [CONTRIBUTING.md](CONTRIBUTING.md). Informa de los problemas de seguridad en privado, como se describe en [SECURITY.md](SECURITY.md).

## Licencia

Publicado bajo la [licencia MIT](LICENSE). Copyright (c) 2026 Ibrahim Gökberk Demir (Maslyon). Puedes usar, copiar, modificar y distribuir este software siempre que se conserve el aviso de copyright y el texto de la licencia. El software se ofrece tal cual, sin garantía.

## Aviso legal

Este proyecto no está afiliado a Instagram ni a Meta. Está pensado para ver, en tu propio navegador, tu propia cuenta y las listas de seguidores que Instagram ya te muestra. Respeta la privacidad de los demás. Lo usas bajo tu responsabilidad y debes cumplir las condiciones de Instagram.

---

**Desarrollado por Maslyon** · [GitHub](https://github.com/Maslyon) · [LinkedIn](https://www.linkedin.com/in/ibrahim-g%C3%B6kberk-demir) · [Instagram](https://www.instagram.com/ibo.boi/)

Si te resulta útil, una estrella en el repositorio es el mejor agradecimiento.

<sub>seguidores instagram, quién me dejó de seguir en instagram, no me siguen de vuelta, extensión chrome, código abierto, privacidad</sub>
