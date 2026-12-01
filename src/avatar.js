/**
 * ============================================================================
 * CREADOR DE AVATAR PERSONALIZABLE — SEÑAS SIN FRONTERAS
 * Estilo Anime Chibi / Cartoon / Minimalista / Realista
 * ============================================================================
 */

export const AVATAR_DEFAULTS = {
  estilo: 'anime',
  cuerpo: 'medio',
  encuadre: 'medio',
  tonoPiel: '#fde2d2',
  formaCara: 'redonda',
  cejas: 'suaves',
  ojosForma: 'anime',
  ojosColor: '#231b18',
  pestanas: true,
  nariz: 'pequena',
  boca: 'sonrisa',
  marcas: 'rubor',
  cabelloEstilo: 'largo-flequillo',
  cabelloLargo: 'largo',
  cabelloColor: '#251b18',
  flequillo: 'recto',
  velloFacial: 'ninguno',
  ropaTipo: 'camiseta',
  ropaColor: '#f3cde0',
  calzado: 'zapatillas',
  accesorio: 'ninguno',
  apodo: '',
  pronombres: 'Ella',
  estado: 'Aprendiendo LSP en Iquitos ✨',
  intereses: 'LSP y Tecnología',
  pose: 'sonrisa',
  fondo: 'crema',
  refFotoUrl: ''
};

let avatarState = { ...AVATAR_DEFAULTS };
let postRegistroCallback = null;
let avatarCamStream = null;

export function cargarAvatarGuardado() {
  try {
    const raw = localStorage.getItem('ssf_avatar_config');
    if (raw) {
      avatarState = { ...AVATAR_DEFAULTS, ...JSON.parse(raw) };
    }
  } catch {
    avatarState = { ...AVATAR_DEFAULTS };
  }
  return avatarState;
}

export function abrirCreadorAvatar(esPostRegistro = false, onFinish = null) {
  cargarAvatarGuardado();
  postRegistroCallback = esPostRegistro ? onFinish : null;

  try {
    const rawUser = localStorage.getItem('ssf_usuario_activo');
    if (rawUser && !avatarState.apodo) {
      const u = JSON.parse(rawUser);
      avatarState.apodo = u.nombre || '';
    }
  } catch {
    // ignorar
  }

  const modal = document.getElementById('avatarCreatorModal');
  if (!modal) return;

  sincronizarControlesConEstado();
  cambiarPestanaAvatar('apariencia');
  renderizarAvatarCanvas();
  modal.classList.remove('hidden');
}

export function cerrarCreadorAvatar() {
  detenerCamaraRefAvatar();
  const modal = document.getElementById('avatarCreatorModal');
  if (modal) modal.classList.add('hidden');
}

export function cambiarPestanaAvatar(tab) {
  ['apariencia', 'ropa', 'perfil', 'pose'].forEach(t => {
    const panel = document.getElementById(`avatar-panel-${t}`);
    const btn = document.getElementById(`avatar-tab-${t}`);
    if (panel) panel.classList.toggle('hidden', t !== tab);
    if (btn) {
      btn.className = t === tab
        ? 'py-2 px-3 rounded-xl text-xs font-extrabold bg-[#0284c7] text-white shadow transition'
        : 'py-2 px-3 rounded-xl text-xs font-extrabold text-slate-600 hover:bg-sky-50 transition';
    }
  });
}

export function actualizarCampoAvatar(campo, valor) {
  avatarState[campo] = valor;
  renderizarAvatarCanvas();
}

export function actualizarColorAvatar(campo, valor) {
  avatarState[campo] = valor;
  document.querySelectorAll(`[data-swatch-group="${campo}"]`).forEach(el => {
    const activo = el.getAttribute('data-swatch-val') === valor;
    el.classList.toggle('ring-2', activo);
    el.classList.toggle('ring-[#0284c7]', activo);
    el.classList.toggle('scale-110', activo);
  });
  renderizarAvatarCanvas();
}

export function avatarAleatorio() {
  const pieles = ['#fde2d2', '#f7cbb2', '#e5a97c', '#c68642', '#8d5524'];
  const pelos = ['#251b18', '#5a3825', '#d9a441', '#b4432a', '#0ea5e9', '#f472b6', '#a855f7'];
  const estilosPelo = ['largo-flequillo', 'corto', 'ondulado', 'coleta', 'bob', 'rizado'];
  const ropas = ['#f3cde0', '#bae6fd', '#0c4a6e', '#d1fae5', '#fef3c7', '#e9d5ff'];
  const poses = ['sonrisa', 'saludo', 'neutra', 'ily'];
  const fondos = ['crema', 'celeste', 'degradado', 'iquitos'];
  const accesorios = ['ninguno', 'lentes', 'audifonos', 'gorra', 'bufanda', 'joyas'];

  const pick = arr => arr[Math.floor(Math.random() * arr.length)];
  avatarState.tonoPiel = pick(pieles);
  avatarState.cabelloColor = pick(pelos);
  avatarState.cabelloEstilo = pick(estilosPelo);
  avatarState.ropaColor = pick(ropas);
  avatarState.pose = pick(poses);
  avatarState.fondo = pick(fondos);
  avatarState.accesorio = pick(accesorios);

  sincronizarControlesConEstado();
  renderizarAvatarCanvas();
}

function sincronizarControlesConEstado() {
  const campos = [
    'estilo', 'cuerpo', 'encuadre', 'formaCara', 'cejas', 'ojosForma',
    'nariz', 'boca', 'marcas', 'cabelloEstilo', 'cabelloLargo', 'flequillo',
    'velloFacial', 'ropaTipo', 'calzado', 'accesorio', 'apodo',
    'pronombres', 'estado', 'intereses', 'pose', 'fondo'
  ];
  campos.forEach(c => {
    const el = document.getElementById(`av-${c}`);
    if (el) el.value = avatarState[c] ?? '';
  });
  const pestEl = document.getElementById('av-pestanas');
  if (pestEl) pestEl.checked = Boolean(avatarState.pestanas);

  ['tonoPiel', 'ojosColor', 'cabelloColor', 'ropaColor'].forEach(cg => {
    actualizarColorAvatar(cg, avatarState[cg]);
  });

  const refImg = document.getElementById('avatar-ref-preview');
  if (refImg) {
    if (avatarState.refFotoUrl) {
      refImg.src = avatarState.refFotoUrl;
      refImg.classList.remove('hidden');
    } else {
      refImg.classList.add('hidden');
    }
  }
}

export function subirFotoReferenciaAvatar(event) {
  const file = event?.target?.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = e => {
    avatarState.refFotoUrl = e.target.result;
    const refImg = document.getElementById('avatar-ref-preview');
    if (refImg) {
      refImg.src = avatarState.refFotoUrl;
      refImg.classList.remove('hidden');
    }
  };
  reader.readAsDataURL(file);
}

export async function tomarFotoCamaraAvatar() {
  const video = document.getElementById('avatar-ref-video');
  const btn = document.getElementById('btn-avatar-cam');
  if (!video || !btn) return;

  if (avatarCamStream) {
    const c = document.createElement('canvas');
    c.width = 240; c.height = 240;
    c.getContext('2d').drawImage(video, 0, 0, 240, 240);
    avatarState.refFotoUrl = c.toDataURL('image/png');
    detenerCamaraRefAvatar();
    sincronizarControlesConEstado();
    return;
  }

  try {
    avatarCamStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user' }, audio: false });
    video.srcObject = avatarCamStream;
    await video.play();
    video.classList.remove('hidden');
    btn.innerHTML = '<i class="fa-solid fa-camera"></i><span>Capturar Foto</span>';
  } catch {
    if (window.mostrarNotificacion) {
      window.mostrarNotificacion('No se pudo activar la cámara para la foto de referencia.', 'error');
    }
  }
}

function detenerCamaraRefAvatar() {
  const video = document.getElementById('avatar-ref-video');
  const btn = document.getElementById('btn-avatar-cam');
  if (avatarCamStream) {
    avatarCamStream.getTracks().forEach(t => t.stop());
    avatarCamStream = null;
  }
  if (video) video.classList.add('hidden');
  if (btn) btn.innerHTML = '<i class="fa-solid fa-video"></i><span>Usar Cámara</span>';
}

export function descargarAvatarPNG() {
  const canvas = document.getElementById('avatar-preview-canvas');
  if (!canvas) return;
  const link = document.createElement('a');
  const nombre = (avatarState.apodo || 'mi-avatar').toLowerCase().replace(/\s+/g, '-');
  link.download = `${nombre}-senas-sin-fronteras.png`;
  link.href = canvas.toDataURL('image/png');
  link.click();
}

export function guardarAvatarYContinuar() {
  const canvas = document.getElementById('avatar-preview-canvas');
  const dataUrl = canvas ? canvas.toDataURL('image/png') : '';

  localStorage.setItem('ssf_avatar_config', JSON.stringify(avatarState));
  if (dataUrl) {
    localStorage.setItem('ssf_avatar_image', dataUrl);
  }

  try {
    const rawUser = localStorage.getItem('ssf_usuario_activo');
    if (rawUser) {
      const u = JSON.parse(rawUser);
      if (avatarState.apodo.trim()) u.nombre = avatarState.apodo.trim();
      u.pronombres = avatarState.pronombres;
      u.estado = avatarState.estado;
      u.intereses = avatarState.intereses;
      u.avatarDataUrl = dataUrl;
      localStorage.setItem('ssf_usuario_activo', JSON.stringify(u));
      if (window.aplicarUsuarioEnInterfaz) window.aplicarUsuarioEnInterfaz(u);
    }
  } catch {
    // ignorar
  }

  cerrarCreadorAvatar();
  if (postRegistroCallback) {
    const cb = postRegistroCallback;
    postRegistroCallback = null;
    cb();
  } else if (window.mostrarNotificacion) {
    window.mostrarNotificacion('¡Avatar guardado en tu perfil con éxito!');
  }
}

// ============================================================================
// MOTOR DE RENDERIZADO DEL AVATAR EN CANVAS (ESTILO ANIME CHIBI + VARIANTES)
// ============================================================================
export function renderizarAvatarCanvas() {
  const canvas = document.getElementById('avatar-preview-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const w = canvas.width;
  const h = canvas.height;
  const s = avatarState;

  ctx.clearRect(0, 0, w, h);

  // 1. Fondo
  if (s.fondo === 'crema') {
    ctx.fillStyle = '#fef3c7';
    ctx.fillRect(0, 0, w, h);
  } else if (s.fondo === 'celeste') {
    ctx.fillStyle = '#bae6fd';
    ctx.fillRect(0, 0, w, h);
  } else if (s.fondo === 'degradado') {
    const g = ctx.createLinearGradient(0, 0, w, h);
    g.addColorStop(0, '#e0f2fe');
    g.addColorStop(1, '#38bdf8');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
  } else if (s.fondo === 'iquitos') {
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, '#bae6fd');
    g.addColorStop(0.65, '#e0f2fe');
    g.addColorStop(1, '#86efac');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#38bdf8';
    ctx.fillRect(0, h * 0.78, w, h * 0.22);
  }

  const cx = w / 2;
  const esCompleto = s.encuadre === 'completo';
  const headY = esCompleto ? h * 0.31 : h * 0.45;
  const headScale = s.estilo === 'anime' ? 1.05 : s.estilo === 'minimalista' ? 0.92 : 0.98;
  const bodyW = s.cuerpo === 'delgado' ? 44 : s.cuerpo === 'atletico' ? 56 : s.cuerpo === 'robusto' ? 64 : 50;
  const outline = s.estilo === 'minimalista' ? '#475569' : '#261b18';

  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  // 2. Cabello trasero (largo, ondulado, bob, coleta)
  const dibujarCabelloTrasero = () => {
    ctx.fillStyle = s.cabelloColor;
    ctx.strokeStyle = outline;
    ctx.lineWidth = 3.2;

    if (s.cabelloEstilo === 'coleta') {
      ctx.beginPath();
      ctx.ellipse(cx + 58, headY - 12, 22, 44, -0.35, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    } else if (s.cabelloEstilo === 'corto') {
      ctx.beginPath();
      ctx.arc(cx, headY - 8, 72 * headScale, Math.PI * 0.9, Math.PI * 2.1);
      ctx.fill();
      ctx.stroke();
    } else {
      const largoExtra = s.cabelloLargo === 'corto' ? 36 : s.cabelloLargo === 'medio' ? 76 : 118;
      ctx.beginPath();
      ctx.moveTo(cx - 72 * headScale, headY - 12);
      ctx.quadraticCurveTo(cx - 94, headY + largoExtra * 0.55, cx - 78, headY + largoExtra);
      ctx.quadraticCurveTo(cx - 40, headY + largoExtra + 14, cx, headY + largoExtra);
      ctx.quadraticCurveTo(cx + 48, headY + largoExtra + 16, cx + 82, headY + largoExtra);
      ctx.quadraticCurveTo(cx + 96, headY + largoExtra * 0.55, cx + 72 * headScale, headY - 12);
      ctx.arc(cx, headY - 12, 72 * headScale, 0, Math.PI, true);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }
  };
  dibujarCabelloTrasero();

  // 3. Mochila (detrás de los hombros si aplica)
  const shoulderY = headY + 62;
  if (s.accesorio === 'mochila') {
    ctx.fillStyle = '#0284c7';
    ctx.strokeStyle = outline;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.roundRect(cx - bodyW - 16, shoulderY + 6, bodyW * 2 + 32, 68, 16);
    ctx.fill();
    ctx.stroke();
  }

  // 4. Piernas y calzado (si encuadre completo)
  if (esCompleto) {
    const hipY = shoulderY + 74;
    ctx.fillStyle = '#1e3a8a';
    ctx.strokeStyle = outline;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.roundRect(cx - 28, hipY, 22, 68, 8);
    ctx.roundRect(cx + 6, hipY, 22, 68, 8);
    ctx.fill();
    ctx.stroke();

    const shoeColors = { zapatillas: '#0ea5e9', botas: '#78350f', sandalias: '#f59e0b', escolares: '#1e293b' };
    ctx.fillStyle = shoeColors[s.calzado] || '#0ea5e9';
    ctx.beginPath();
    ctx.ellipse(cx - 19, hipY + 72, 16, 8, 0, 0, Math.PI * 2);
    ctx.ellipse(cx + 19, hipY + 72, 16, 8, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }

  // 5. Vestimenta y torso
  ctx.fillStyle = s.ropaColor;
  ctx.strokeStyle = outline;
  ctx.lineWidth = 3.2;
  const torsoH = esCompleto ? 78 : h - shoulderY + 12;
  ctx.beginPath();
  ctx.moveTo(cx - bodyW, shoulderY + torsoH);
  ctx.lineTo(cx - bodyW + 6, shoulderY + 14);
  ctx.quadraticCurveTo(cx - bodyW + 10, shoulderY, cx - 18, shoulderY);
  ctx.lineTo(cx + 18, shoulderY);
  ctx.quadraticCurveTo(cx + bodyW - 10, shoulderY, cx + bodyW - 6, shoulderY + 14);
  ctx.lineTo(cx + bodyW, shoulderY + torsoH);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  if (s.ropaTipo === 'chaqueta' || s.ropaTipo === 'uniforme') {
    ctx.strokeStyle = outline;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(cx, shoulderY + 10);
    ctx.lineTo(cx, shoulderY + torsoH);
    ctx.stroke();
  } else if (s.ropaTipo === 'polera') {
    ctx.fillStyle = '#0284c7';
    ctx.font = 'bold 11px "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('LSP', cx, shoulderY + 46);
  }

  // Cuello de camisa
  ctx.strokeStyle = outline;
  ctx.lineWidth = 2.6;
  ctx.beginPath();
  ctx.arc(cx, shoulderY + 4, 18, 0.1, Math.PI - 0.1);
  ctx.stroke();

  // Bufanda celeste si aplica
  if (s.accesorio === 'bufanda') {
    ctx.fillStyle = '#38bdf8';
    ctx.strokeStyle = outline;
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.roundRect(cx - 26, shoulderY - 6, 52, 18, 9);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.roundRect(cx + 4, shoulderY + 6, 16, 36, 5);
    ctx.fill();
    ctx.stroke();
  }

  // 6. Pose de brazos/manos (saludo o ILY 🤟)
  if (s.pose === 'saludo' || s.pose === 'ily') {
    const hx = cx + bodyW + 18;
    const hy = shoulderY + 12;
    ctx.fillStyle = s.tonoPiel;
    ctx.strokeStyle = outline;
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.roundRect(hx - 11, hy - 10, 22, 20, 6);
    ctx.fill();
    ctx.stroke();

    const dedos = s.pose === 'ily' ? [true, true, false, false, true] : [true, true, true, true, true];
    const dx = [-14, -8, -2, 4, 9];
    const dh = [10, 15, 17, 15, 12];
    dedos.forEach((up, i) => {
      if (up) {
        ctx.beginPath();
        ctx.roundRect(hx + dx[i], i === 0 ? hy - 3 : hy - 10 - dh[i], 5, dh[i], 2.5);
        ctx.fill();
        ctx.stroke();
      }
    });
  }

  // 7. Cuello y Cabeza
  ctx.fillStyle = s.tonoPiel;
  ctx.strokeStyle = outline;
  ctx.lineWidth = 3;
  ctx.fillRect(cx - 13, headY + 42, 26, 22);
  ctx.strokeRect(cx - 13, headY + 42, 26, 22);

  // Orejas (+ joyas si aplica)
  ctx.fillStyle = s.tonoPiel;
  ctx.beginPath();
  ctx.arc(cx - 60 * headScale, headY + 12, 9, 0, Math.PI * 2);
  ctx.arc(cx + 60 * headScale, headY + 12, 9, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  if (s.accesorio === 'joyas') {
    ctx.fillStyle = '#fbbf24';
    ctx.beginPath();
    ctx.arc(cx - 62 * headScale, headY + 22, 4, 0, Math.PI * 2);
    ctx.arc(cx + 62 * headScale, headY + 22, 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }

  // Forma de la cara
  const rx = s.formaCara === 'ovalada' ? 54 : s.formaCara === 'cuadrada' ? 58 : 60;
  const ry = s.formaCara === 'ovalada' ? 60 : 54;
  ctx.fillStyle = s.tonoPiel;
  ctx.strokeStyle = outline;
  ctx.lineWidth = 3.2;
  ctx.beginPath();
  if (s.formaCara === 'cuadrada') {
    ctx.roundRect(cx - rx * headScale, headY - ry * headScale, rx * 2 * headScale, ry * 2 * headScale, 28);
  } else {
    ctx.ellipse(cx, headY, rx * headScale, ry * headScale, 0, 0, Math.PI * 2);
  }
  ctx.fill();
  ctx.stroke();

  // Marcas faciales (rubor como la imagen, pecas, lunar)
  if (s.marcas === 'rubor') {
    ctx.fillStyle = 'rgba(244, 114, 114, 0.35)';
    ctx.beginPath();
    ctx.ellipse(cx - 32, headY + 22, 13, 7, 0, 0, Math.PI * 2);
    ctx.ellipse(cx + 32, headY + 22, 13, 7, 0, 0, Math.PI * 2);
    ctx.fill();
  } else if (s.marcas === 'pecas') {
    ctx.fillStyle = '#b45309';
    [-34, -27, -21, 21, 27, 34].forEach((px, i) => {
      ctx.beginPath();
      ctx.arc(cx + px, headY + 18 + (i % 2) * 4, 1.5, 0, Math.PI * 2);
      ctx.fill();
    });
  } else if (s.marcas === 'lunar') {
    ctx.fillStyle = outline;
    ctx.beginPath();
    ctx.arc(cx + 26, headY + 24, 2.2, 0, Math.PI * 2);
    ctx.fill();
  }

  // 8. Ojos (grandes estilo anime chibi como la imagen, almendrados o redondos)
  const eyeY = headY + 6;
  const eyeSep = 26;
  const eyeRx = s.ojosForma === 'anime' ? 15 : s.ojosForma === 'redondos' ? 13 : 14;
  const eyeRy = s.ojosForma === 'anime' ? 17 : s.ojosForma === 'redondos' ? 13 : 10;

  [-1, 1].forEach(side => {
    const ex = cx + side * eyeSep;
    // Esclerótica
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.ellipse(ex, eyeY, eyeRx, eyeRy, 0, 0, Math.PI * 2);
    ctx.fill();

    // Iris
    ctx.fillStyle = s.ojosColor;
    ctx.beginPath();
    ctx.ellipse(ex, eyeY + 1, eyeRx * 0.78, eyeRy * 0.85, 0, 0, Math.PI * 2);
    ctx.fill();

    // Brillos brillantes estilo anime
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(ex - 4, eyeY - 4, 4.5, 0, Math.PI * 2);
    ctx.arc(ex + 4, eyeY + 5, 2, 0, Math.PI * 2);
    ctx.fill();

    // Pestañas superiores
    ctx.strokeStyle = outline;
    ctx.lineWidth = s.pestanas ? 4 : 2.5;
    ctx.beginPath();
    ctx.arc(ex, eyeY, eyeRx, Math.PI * 1.1, Math.PI * 1.9);
    ctx.stroke();
    if (s.pestanas) {
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(ex + side * (eyeRx - 1), eyeY - 6);
      ctx.lineTo(ex + side * (eyeRx + 6), eyeY - 10);
      ctx.stroke();
    }
  });

  // Cejas
  ctx.strokeStyle = outline;
  ctx.lineWidth = s.cejas === 'gruesas' ? 4 : 2.5;
  [-1, 1].forEach(side => {
    const bx = cx + side * eyeSep;
    ctx.beginPath();
    if (s.cejas === 'arqueadas') {
      ctx.moveTo(bx - 12, eyeY - 22);
      ctx.quadraticCurveTo(bx, eyeY - 29, bx + 12, eyeY - 22);
    } else {
      ctx.moveTo(bx - 11, eyeY - 22);
      ctx.lineTo(bx + 11, eyeY - 22);
    }
    ctx.stroke();
  });

  // Nariz
  ctx.strokeStyle = '#c2855a';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  if (s.nariz === 'recta') {
    ctx.moveTo(cx, headY + 10);
    ctx.lineTo(cx, headY + 20);
  } else {
    ctx.arc(cx, headY + 19, 2.2, 0.2, Math.PI - 0.2);
  }
  ctx.stroke();

  // Boca / Expresión
  ctx.strokeStyle = outline;
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  if (s.boca === 'amplia') {
    ctx.fillStyle = '#fb7185';
    ctx.arc(cx, headY + 30, 10, 0, Math.PI);
    ctx.fill();
    ctx.stroke();
  } else if (s.boca === 'sorpresa') {
    ctx.ellipse(cx, headY + 33, 5, 6, 0, 0, Math.PI * 2);
    ctx.stroke();
  } else if (s.boca === 'neutra') {
    ctx.moveTo(cx - 8, headY + 33);
    ctx.lineTo(cx + 8, headY + 33);
    ctx.stroke();
  } else {
    ctx.arc(cx, headY + 26, 11, 0.3, Math.PI - 0.3);
    ctx.stroke();
  }

  // Vello facial
  if (s.velloFacial === 'bigote') {
    ctx.fillStyle = s.cabelloColor;
    ctx.beginPath();
    ctx.ellipse(cx - 8, headY + 26, 8, 3, -0.2, 0, Math.PI * 2);
    ctx.ellipse(cx + 8, headY + 26, 8, 3, 0.2, 0, Math.PI * 2);
    ctx.fill();
  } else if (s.velloFacial === 'barba') {
    ctx.fillStyle = s.cabelloColor;
    ctx.beginPath();
    ctx.arc(cx, headY + 14, 44, 0.25, Math.PI - 0.25);
    ctx.fill();
  }

  // 9. Flequillo y brillos del cabello (como la imagen de referencia)
  if (s.flequillo !== 'ninguno') {
    ctx.fillStyle = s.cabelloColor;
    ctx.strokeStyle = outline;
    ctx.lineWidth = 2.8;
    ctx.beginPath();
    ctx.arc(cx, headY - 12, 62 * headScale, Math.PI, 0, false);
    if (s.flequillo === 'recto') {
      for (let bx = cx + 56; bx >= cx - 56; bx -= 16) {
        ctx.lineTo(bx - 8, headY - 2 + (Math.abs(bx - cx) < 20 ? 6 : 0));
        ctx.lineTo(bx - 16, headY - 16);
      }
    } else {
      ctx.quadraticCurveTo(cx + 10, headY - 2, cx - 58, headY - 10);
    }
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Destellos blancos en el cabello (estilo anime de la imagen)
    if (s.estilo === 'anime') {
      ctx.fillStyle = 'rgba(255, 255, 255, 0.88)';
      ctx.beginPath();
      ctx.roundRect(cx - 40, headY - 46, 14, 7, 3);
      ctx.roundRect(cx + 22, headY - 46, 16, 7, 3);
      ctx.fill();
    }
  }

  // 10. Accesorios frontales (Lentes, Gorra, Sombrero, Audífonos)
  if (s.accesorio === 'lentes') {
    ctx.strokeStyle = '#0284c7';
    ctx.lineWidth = 3;
    ctx.fillStyle = 'rgba(186, 230, 253, 0.25)';
    ctx.beginPath();
    ctx.roundRect(cx - 46, eyeY - 14, 38, 28, 9);
    ctx.roundRect(cx + 8, eyeY - 14, 38, 28, 9);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(cx - 8, eyeY);
    ctx.lineTo(cx + 8, eyeY);
    ctx.stroke();
  } else if (s.accesorio === 'audifonos') {
    ctx.strokeStyle = '#0ea5e9';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.arc(cx, headY - 8, 66 * headScale, Math.PI * 1.05, Math.PI * 1.95);
    ctx.stroke();
    ctx.fillStyle = '#0284c7';
    ctx.beginPath();
    ctx.roundRect(cx - 72 * headScale, headY - 6, 14, 28, 7);
    ctx.roundRect(cx + 58 * headScale, headY - 6, 14, 28, 7);
    ctx.fill();
  } else if (s.accesorio === 'gorra') {
    ctx.fillStyle = '#0ea5e9';
    ctx.strokeStyle = outline;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(cx, headY - 30, 58, Math.PI, 0);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(cx + 12, headY - 28, 56, 11, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  } else if (s.accesorio === 'sombrero') {
    ctx.fillStyle = '#d97706';
    ctx.strokeStyle = outline;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.ellipse(cx, headY - 40, 80, 14, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.roundRect(cx - 42, headY - 78, 84, 38, 12);
    ctx.fill();
    ctx.stroke();
  }
}

// Exponer funciones al objeto global window
window.abrirCreadorAvatar = abrirCreadorAvatar;
window.cerrarCreadorAvatar = cerrarCreadorAvatar;
window.cambiarPestanaAvatar = cambiarPestanaAvatar;
window.actualizarCampoAvatar = actualizarCampoAvatar;
window.actualizarColorAvatar = actualizarColorAvatar;
window.avatarAleatorio = avatarAleatorio;
window.subirFotoReferenciaAvatar = subirFotoReferenciaAvatar;
window.tomarFotoCamaraAvatar = tomarFotoCamaraAvatar;
window.descargarAvatarPNG = descargarAvatarPNG;
window.guardarAvatarYContinuar = guardarAvatarYContinuar;

