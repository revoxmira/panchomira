/* panchomira.es — Pantalla completa + ✕ a la portada, común a las 30 webapps. */
(() => {
  if (location.hostname === 'panchomira.es' || document.getElementById('pm-pantalla')) return;
  const caja = document.createElement('nav');
  caja.id = 'pm-pantalla';
  caja.setAttribute('aria-label', 'Pantalla completa y volver a la portada');
  caja.style.cssText = 'position:fixed;top:calc(env(safe-area-inset-top,0px) + 10px);right:calc(env(safe-area-inset-right,0px) + 10px);z-index:2147483647;display:flex;gap:6px;font:600 15px/1 system-ui,-apple-system,"Segoe UI",sans-serif';
  const estilo = 'display:grid;place-items:center;width:38px;height:38px;padding:0;border:1px solid rgba(255,255,255,.45);border-radius:999px;background:rgba(10,14,20,.78);color:#fff;text-decoration:none;cursor:pointer;box-shadow:0 2px 10px rgba(0,0,0,.35);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px)';
  const yaTiene = [...document.querySelectorAll('button')].some(b => /pantalla completa/i.test(b.textContent));
  if (!yaTiene && document.fullscreenEnabled && document.documentElement.requestFullscreen) {
    const boton = document.createElement('button');
    boton.type = 'button';
    boton.textContent = '⛶';
    boton.title = 'Pantalla completa';
    boton.setAttribute('aria-label', 'Pantalla completa');
    boton.style.cssText = estilo;
    const sincronizar = () => {
      const activa = !!document.fullscreenElement;
      boton.title = activa ? 'Salir de pantalla completa' : 'Pantalla completa';
      boton.setAttribute('aria-label', boton.title);
      boton.setAttribute('aria-pressed', String(activa));
    };
    boton.addEventListener('click', () => {
      if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
      else document.documentElement.requestFullscreen().catch(() => {});
    });
    document.addEventListener('fullscreenchange', sincronizar);
    sincronizar();
    caja.append(boton);
  }
  const cerrar = document.createElement('a');
  cerrar.href = 'https://panchomira.es/';
  cerrar.textContent = '✕';
  cerrar.title = 'Volver a la portada';
  cerrar.setAttribute('aria-label', 'Cerrar y volver a la portada de panchomira.es');
  cerrar.style.cssText = estilo;
  caja.append(cerrar);
  document.body.append(caja);
})();
