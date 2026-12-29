/* panchomira.es — Pantalla completa + ✕ a la portada, común a las 30 webapps.
   v2 (2026-12-29): ⛶ siempre visible. Donde el navegador deja pantalla
   completa de página (Android/escritorio) la usa; en Safari de iPhone,
   que no la deja, activa un modo inmersivo CSS a todo el alto útil
   (100dvh, sin márgenes, con su propio desplazamiento) en vez de no
   hacer nada. Espera al DOM aunque el script vaya en el <head>. */
(() => {
  if (location.hostname === 'panchomira.es') return;

  const arrancar = () => {
    if (!document.body || document.getElementById('pm-pantalla')) return;

    // Sin márgenes arriba: viewport-fit=cover + metas de webapp, para que
    // al añadirla a la pantalla de inicio abra sin barras de Safari.
    try {
      let vp = document.querySelector('meta[name="viewport"]');
      if (!vp) {
        vp = document.createElement('meta');
        vp.name = 'viewport';
        vp.content = 'width=device-width, initial-scale=1';
        document.head.appendChild(vp);
      }
      if (!/viewport-fit/.test(vp.content)) vp.content += ', viewport-fit=cover';
      for (const [nombre, valor] of [
        ['mobile-web-app-capable', 'yes'],
        ['apple-mobile-web-app-capable', 'yes'],
        ['apple-mobile-web-app-status-bar-style', 'black-translucent'],
      ]) {
        if (!document.querySelector(`meta[name="${nombre}"]`)) {
          const m = document.createElement('meta');
          m.name = nombre; m.content = valor;
          document.head.appendChild(m);
        }
      }
    } catch (_) {}

    const estilo = document.createElement('style');
    estilo.id = 'pm-pantalla-css';
    estilo.textContent = `
      html.pm-inmersiva, html.pm-inmersiva body {
        height: 100dvh !important; max-height: 100dvh !important;
        margin: 0 !important; padding: 0 !important;
      }
      html.pm-inmersiva { overflow: hidden !important; }
      html.pm-inmersiva body {
        overflow-y: auto !important; overflow-x: hidden !important;
        -webkit-overflow-scrolling: touch; overscroll-behavior: none;
      }`;
    document.head.appendChild(estilo);

    const caja = document.createElement('nav');
    caja.id = 'pm-pantalla';
    caja.setAttribute('aria-label', 'Pantalla completa y volver a la portada');
    caja.style.cssText = 'position:fixed;top:calc(env(safe-area-inset-top,0px) + 10px);right:calc(env(safe-area-inset-right,0px) + 10px);z-index:2147483647;display:flex;gap:6px;font:600 15px/1 system-ui,-apple-system,"Segoe UI",sans-serif';
    const botonCss = 'display:grid;place-items:center;width:38px;height:38px;padding:0;border:1px solid rgba(255,255,255,.45);border-radius:999px;background:rgba(10,14,20,.78);color:#fff;text-decoration:none;cursor:pointer;box-shadow:0 2px 10px rgba(0,0,0,.35);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);-webkit-tap-highlight-color:transparent';

    const boton = document.createElement('button');
    boton.type = 'button';
    boton.textContent = '⛶';
    boton.style.cssText = botonCss;

    const activa = () => !!document.fullscreenElement ||
      document.documentElement.classList.contains('pm-inmersiva');
    const sincronizar = () => {
      boton.title = activa() ? 'Salir de pantalla completa' : 'Pantalla completa';
      boton.setAttribute('aria-label', boton.title);
      boton.setAttribute('aria-pressed', String(activa()));
    };

    const inmersiva = (on) => {
      document.documentElement.classList.toggle('pm-inmersiva', on);
      if (on) {
        // Colapsa las barras de Safari en iPhone al desplazar.
        try { window.scrollTo(0, 1); } catch (_) {}
        setTimeout(() => { try { window.scrollTo(0, 1); } catch (_) {} }, 60);
      }
      sincronizar();
      window.dispatchEvent(new Event('resize'));
    };

    boton.addEventListener('click', async () => {
      if (document.fullscreenElement) {
        try { await document.exitFullscreen(); } catch (_) {}
        sincronizar();
        return;
      }
      if (document.documentElement.classList.contains('pm-inmersiva')) {
        inmersiva(false);
        return;
      }
      const raiz = document.documentElement;
      if (document.fullscreenEnabled && raiz.requestFullscreen) {
        try {
          await raiz.requestFullscreen({ navigationUI: 'hide' });
          sincronizar();
          return;
        } catch (_) {
          try { await raiz.requestFullscreen(); sincronizar(); return; }
          catch (_) { /* cae al modo inmersivo */ }
        }
      }
      inmersiva(true);
    });
    document.addEventListener('fullscreenchange', sincronizar);
    sincronizar();
    caja.appendChild(boton);

    const cerrar = document.createElement('a');
    cerrar.href = 'https://panchomira.es/';
    cerrar.textContent = '✕';
    cerrar.title = 'Volver a la portada';
    cerrar.setAttribute('aria-label', 'Cerrar y volver a la portada de panchomira.es');
    cerrar.style.cssText = botonCss;
    caja.appendChild(cerrar);

    document.body.appendChild(caja);
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', arrancar, { once: true });
  } else {
    arrancar();
  }
})();
