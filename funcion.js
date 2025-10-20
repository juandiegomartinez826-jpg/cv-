document.addEventListener('DOMContentLoaded', () => {
  const boton = document.getElementById('btn-modo');

  if (!boton) {
    console.error('ERROR: No se encontró el elemento con id "btn-modo". Revisa index.html');
    return;
  }

  const storage = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { console.warn('localStorage no disponible:', e); return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) { console.warn('No se pudo guardar en localStorage:', e); } }
  };

  console.log('funcion.js cargado → botón encontrado:', boton);

  // Inicializar según lo guardado
  const modoGuardado = storage.get('modo');
  console.log('modoGuardado =', modoGuardado);
  if (modoGuardado === 'oscuro') {
    document.body.classList.add('oscuro');
    boton.textContent = '☀️ Cambiar a Modo Claro';
  }

  // Listener
  boton.addEventListener('click', () => {
    const esOscuro = document.body.classList.toggle('oscuro');
    boton.textContent = esOscuro ? '☀️ Cambiar a Modo Claro' : '🌙 Cambiar a Modo Oscuro';
    storage.set('modo', esOscuro ? 'oscuro' : 'claro');
    console.log('CLICK → modo ahora:', esOscuro ? 'oscuro' : 'claro');
  });
});
