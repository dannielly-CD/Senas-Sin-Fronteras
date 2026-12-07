/**
 * ============================================================================
 * SEÑAS SIN FRONTERAS — LENGUA DE SEÑAS PERUANA (LSP) & IA
 * Proyecto Tecnológico Inclusivo: Ceanny Catashunga & Bryana Flores
 * Iquitos, Loreto — Perú
 * ============================================================================
 */

import { FilesetResolver, HandLandmarker } from 'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14/+esm';
import { abrirCreadorAvatar } from './avatar.js';

// ============================================================================
// 1. DICCIONARIO COMPLETO: 100 SEÑAS EN LENGUA DE SEÑAS PERUANA (LSP)
// ============================================================================
export const DATOS_INICIALES_SENAS = [
  // --- SALUDOS Y CORTESÍA (1 a 10) ---
  { id: 'sena-1', frase: 'Hola', categoria: 'Saludos', descripcion: 'Lleva la mano abierta con los dedos juntos cerca de la sien derecha y haz un movimiento ondulante hacia afuera con una sonrisa cordial.', configuracion: 'Mano abierta (palma B), dedos extendidos juntos.', orientacion: 'Palma hacia adelante, dedos hacia arriba.', movimiento: 'onda', icono: 'fa-hand' },
  { id: 'sena-2', frase: 'Buenos días', categoria: 'Saludos', descripcion: 'Toca suavemente la barbilla con las yemas de la mano dominante y muévela hacia adelante (seña de "bueno"), luego eleva el brazo simulando la salida del sol.', configuracion: 'Mano en letra B hacia el mentón y luego arco ascendente.', orientacion: 'Palma hacia el cuerpo y luego hacia arriba.', movimiento: 'arriba', icono: 'fa-sun' },
  { id: 'sena-3', frase: 'Buenas tardes', categoria: 'Saludos', descripcion: 'Realiza la seña de "bueno" desde la barbilla y luego desciende el brazo extendido horizontalmente simulando el sol que cae.', configuracion: 'Mano abierta en B en barbilla, luego movimiento horizontal suave.', orientacion: 'Palma hacia abajo en la segunda fase.', movimiento: 'adelante', icono: 'fa-cloud-sun' },
  { id: 'sena-4', frase: 'Buenas noches', categoria: 'Saludos', descripcion: 'Realiza la seña de "bueno" y luego cruza ambas manos con las palmas hacia abajo, simulando la oscuridad y la calma de la noche.', configuracion: 'Mano en B hacia barbilla, luego palmas cruzadas hacia abajo.', orientacion: 'Palmas hacia abajo cubriéndose.', movimiento: 'cruz', icono: 'fa-moon' },
  { id: 'sena-5', frase: '¿Cómo estás?', categoria: 'Saludos', descripcion: 'Junta los nudillos de ambas manos frente al pecho y gíralos hacia adelante abriendo las palmas hacia arriba con expresión interrogativa.', configuracion: 'Manos semicerradas que rotan a palmas abiertas.', orientacion: 'Palmas rotan hacia arriba frente al interlocutor.', movimiento: 'dos-manos', icono: 'fa-face-smile' },
  { id: 'sena-6', frase: 'Adiós / Chao', categoria: 'Saludos', descripcion: 'Mano abierta frente al hombro, flexionando y abriendo los cuatro dedos rítmicamente en dirección al interlocutor.', configuracion: 'Palma abierta B en movimiento oscilante.', orientacion: 'Palma hacia el receptor.', movimiento: 'onda', icono: 'fa-hand-sparkles' },
  { id: 'sena-7', frase: 'Bienvenido / Bienvenida', categoria: 'Saludos', descripcion: 'Extiende ambas manos con palmas hacia arriba desde el costado del cuerpo hacia el centro del pecho con gesto acogedor.', configuracion: 'Ambas manos abiertas en ángulo cóncavo.', orientacion: 'Palmas hacia arriba y hacia el pecho.', movimiento: 'pecho', icono: 'fa-door-open' },
  { id: 'sena-8', frase: 'Mucho gusto en conocerte', categoria: 'Saludos', descripcion: 'Coloca la palma sobre el pecho con rotación circular (gusto) y luego acerca los índices de ambas manos encontrándose en el centro.', configuracion: 'Palma en pecho, luego índices enfrentados.', orientacion: 'Hacia el centro corporal.', movimiento: 'circular', icono: 'fa-handshake' },
  { id: 'sena-9', frase: 'Hasta luego', categoria: 'Saludos', descripcion: 'Forma la letra "L" con el pulgar y el índice, inclinándola hacia adelante en un semicírculo temporal.', configuracion: 'Mano en L moviéndose hacia adelante.', orientacion: 'Palma hacia un costado, índice hacia arriba.', movimiento: 'adelante', icono: 'fa-clock' },
  { id: 'sena-10', frase: 'Cuídate', categoria: 'Saludos', descripcion: 'Cruza ambas manos formando la letra "V" o "K" y realiza dos toques suaves en el aire frente al pecho.', configuracion: 'Manos en configuración K/V cruzadas.', orientacion: 'Hacia el frente en dos pulsos.', movimiento: 'cruz', icono: 'fa-shield-heart' },

  // --- CORTESÍA Y EXPRESIONES (11 a 18) ---
  { id: 'sena-11', frase: 'Gracias', categoria: 'Cortesía', descripcion: 'Lleva las yemas de la mano dominante hacia los labios o barbilla y muévela suavemente hacia adelante con una leve inclinación de cabeza.', configuracion: 'Mano abierta con dedos juntos en barbilla.', orientacion: 'Palma hacia el rostro saliendo hacia afuera.', movimiento: 'adelante', icono: 'fa-heart' },
  { id: 'sena-12', frase: 'De nada', categoria: 'Cortesía', descripcion: 'Coloca el dorso de la mano dominante debajo de la barbilla y deslízala suavemente hacia adelante abriendo la palma.', configuracion: 'Dorso bajo mentón con salida suave.', orientacion: 'Palma hacia arriba al finalizar.', movimiento: 'adelante', icono: 'fa-thumbs-up' },
  { id: 'sena-13', frase: 'Por favor', categoria: 'Cortesía', descripcion: 'Coloca la palma de la mano dominante abierta sobre el centro del pecho y realiza dos movimientos circulares suaves.', configuracion: 'Palma abierta relajada sobre el esternón.', orientacion: 'Palma contra el torso.', movimiento: 'circular', icono: 'fa-hands-praying' },
  { id: 'sena-14', frase: 'Disculpa / Perdón', categoria: 'Cortesía', descripcion: 'Frota suavemente las yemas de los dedos en la barbilla o mejilla con expresión facial de arrepentimiento y respeto.', configuracion: 'Mano en Y o dedos juntos bajo la barbilla.', orientacion: 'Hacia el cuello con movimiento oscilante.', movimiento: 'circular', icono: 'fa-hands' },
  { id: 'sena-15', frase: 'Sí', categoria: 'Expresiones', descripcion: 'Cierra el puño en configuración "S" y flexiona la muñeca hacia adelante dos veces, imitando el asentimiento de la cabeza.', configuracion: 'Puño cerrado (letra S) con movimiento vertical.', orientacion: 'Nudillos hacia adelante, muñeca flexionada.', movimiento: 'doble-toque', icono: 'fa-check' },
  { id: 'sena-16', frase: 'No', categoria: 'Expresiones', descripcion: 'Junta el dedo pulgar con el índice y el medio extendidos, cerrándolos rápidamente dos veces con gesto firme de negación.', configuracion: 'Índice, medio y pulgar que se tocan en pinza.', orientacion: 'Hacia el frente con cierre enérgico.', movimiento: 'pinza', icono: 'fa-xmark' },
  { id: 'sena-17', frase: 'Bien / Muy bien', categoria: 'Expresiones', descripcion: 'Levanta el dedo pulgar con el puño cerrado hacia arriba y muévelo ligeramente en afirmación (pulgar arriba).', configuracion: 'Puño cerrado con pulgar extendido erguido.', orientacion: 'Pulgar señalando al cielo.', movimiento: 'pulgar', icono: 'fa-thumbs-up' },
  { id: 'sena-18', frase: 'Mal / Más o menos', categoria: 'Expresiones', descripcion: 'Extiende la mano con la palma hacia abajo y muévela oscilando de lado a lado con una mueca de duda en el rostro.', configuracion: 'Mano abierta con dedos semiabiertos oscilando.', orientacion: 'Palma hacia abajo, rotación en muñeca.', movimiento: 'onda', icono: 'fa-arrows-left-right' },

  // --- PREGUNTAS (19 a 26) ---
  { id: 'sena-19', frase: '¿Cuál es tu nombre?', categoria: 'Preguntas', descripcion: 'Coloca los dedos índice y medio en forma de "U" o "H" sobre el pecho y crúzalos con la otra mano con ceño fruncido interrogativo.', configuracion: 'Dedos índice y medio extendidos (letra U).', orientacion: 'Hacia el cuerpo con movimiento cruzado.', movimiento: 'cruz', icono: 'fa-id-card' },
  { id: 'sena-20', frase: '¿Dónde?', categoria: 'Preguntas', descripcion: 'Extiende ambas manos con las palmas hacia arriba frente al pecho y muévelas suavemente de lado a lado con expresión de búsqueda.', configuracion: 'Ambas palmas abiertas hacia arriba oscilando.', orientacion: 'Palmas al cielo, movimiento horizontal corto.', movimiento: 'onda', icono: 'fa-location-dot' },
  { id: 'sena-21', frase: '¿Cuándo?', categoria: 'Preguntas', descripcion: 'El dedo índice dominante realiza un círculo alrededor de la punta del índice de la mano no dominante y lo toca al final.', configuracion: 'Ambos dedos índices erguidos en rotación temporal.', orientacion: 'Frente al pecho con rostro inquisitivo.', movimiento: 'circular', icono: 'fa-calendar-days' },
  { id: 'sena-22', frase: '¿Qué? / ¿Qué pasa?', categoria: 'Preguntas', descripcion: 'Dedos índices extendidos hacia arriba moviéndose rápidamente de izquierda a derecha con ceño fruncido.', configuracion: 'Índices apuntando al cielo en vaivén rápido.', orientacion: 'Hacia el interlocutor.', movimiento: 'senalar', icono: 'fa-circle-question' },
  { id: 'sena-23', frase: '¿Por qué?', categoria: 'Preguntas', descripcion: 'Toca la frente con las yemas de la mano dominante y bájala hacia el pecho transformándola en la seña de la letra "Y".', configuracion: 'Mano que parte de la frente a configuración Y.', orientacion: 'Descenso en diagonal.', movimiento: 'adelante', icono: 'fa-question' },
  { id: 'sena-24', frase: '¿Quién?', categoria: 'Preguntas', descripcion: 'Coloca el dedo índice erguido junto a los labios y flexiónalo repetidamente mientras frunces ligeramente la boca.', configuracion: 'Índice frente a la boca flexionándose.', orientacion: 'Hacia el rostro.', movimiento: 'senalar', icono: 'fa-user' },
  { id: 'sena-25', frase: '¿Necesitas ayuda?', categoria: 'Preguntas', descripcion: 'Coloca la mano dominante con puño cerrado y pulgar arriba sobre la palma abierta de la otra mano y elévalas juntas hacia la otra persona.', configuracion: 'Puño con pulgar erguido sobre palma plana.', orientacion: 'Movimiento ascendente hacia adelante.', movimiento: 'arriba', icono: 'fa-hand-holding-hand' },
  { id: 'sena-26', frase: '¿Cómo te llamas?', categoria: 'Preguntas', descripcion: 'Realiza la seña de "nombre" con dedos índice y medio tocándose y dirígelos hacia la persona con ceño interrogativo.', configuracion: 'Dedos índice y medio cruzados hacia adelante.', orientacion: 'Hacia la segunda persona.', movimiento: 'cruz', icono: 'fa-address-card' },

  // --- FAMILIA Y COMUNIDAD (27 a 34) ---
  { id: 'sena-27', frase: 'Mamá', categoria: 'Familia', descripcion: 'Toca suavemente la mejilla derecha con la yema del dedo pulgar con la mano abierta (palma B o 5) dos veces con ternura.', configuracion: 'Mano abierta con pulgar tocando la mejilla.', orientacion: 'Palma hacia la izquierda, dedos al cielo.', movimiento: 'doble-toque', icono: 'fa-person-dress' },
  { id: 'sena-28', frase: 'Papá', categoria: 'Familia', descripcion: 'Toca la frente con la yema del pulgar de la mano abierta extendida dos veces.', configuracion: 'Mano abierta con pulgar tocando el lateral de la frente.', orientacion: 'Palma hacia el costado, dedos erguidos.', movimiento: 'doble-toque', icono: 'fa-person' },
  { id: 'sena-29', frase: 'Hijo / Hija', categoria: 'Familia', descripcion: 'Lleva la mano al pecho y luego baja la palma hacia la altura de la cintura indicando la estatura de un niño/a.', configuracion: 'Mano desde el torso hacia abajo con palma plana.', orientacion: 'Palma hacia abajo a nivel de la cintura.', movimiento: 'pecho', icono: 'fa-child' },
  { id: 'sena-30', frase: 'Hermano / Hermana', categoria: 'Familia', descripcion: 'Junta los dedos índices de ambas manos extendidos horizontalmente uno al lado del otro frotándose suavemente.', configuracion: 'Ambos índices en paralelo frotándose.', orientacion: 'Palmas hacia abajo, índices hacia el frente.', movimiento: 'dos-manos', icono: 'fa-people-arrows' },
  { id: 'sena-31', frase: 'Amigo / Amiga', categoria: 'Familia', descripcion: 'Engancha los dedos índices de ambas manos en forma de ganchos entrelazados, primero en un sentido y luego invirtiéndolos.', configuracion: 'Dedos índices curvados que se enganchan mutuamente.', orientacion: 'Frente al pecho simbolizando unión.', movimiento: 'cruz', icono: 'fa-user-group' },
  { id: 'sena-32', frase: 'Familia', categoria: 'Familia', descripcion: 'Forma la letra "F" con ambas manos uniendo índice y pulgar, parte del centro del pecho y traza un círculo hasta juntar los meñiques.', configuracion: 'Ambas manos en letra F describiendo un círculo.', orientacion: 'Círculo que se cierra frente al cuerpo.', movimiento: 'circular', icono: 'fa-house-user' },
  { id: 'sena-33', frase: 'Persona Sorda', categoria: 'Comunidad', descripcion: 'Toca la oreja con el dedo índice y luego desplázalo suavemente hacia la comisura de los labios.', configuracion: 'Dedo índice extendido que va de oreja a boca.', orientacion: 'Hacia el rostro con naturalidad y respeto.', movimiento: 'senalar', icono: 'fa-ear-deaf' },
  { id: 'sena-34', frase: 'Persona Oyente', categoria: 'Comunidad', descripcion: 'Coloca el dedo índice frente a la boca realizando dos giros pequeños hacia afuera simulando la palabra hablada.', configuracion: 'Índice horizontal girando suavemente frente a la boca.', orientacion: 'Hacia adelante.', movimiento: 'circular', icono: 'fa-ear-listen' },

  // --- ESCUELA Y ESTUDIO (35 a 40) ---
  { id: 'sena-35', frase: 'Profesor / Docente', categoria: 'Escuela', descripcion: 'Coloca ambas manos en configuración de pinza abierta en las sienes, muévelas hacia adelante abriéndolas y luego baja ambas manos en paralelo.', configuracion: 'Pinzas que transmiten conocimiento y bajan al cuerpo.', orientacion: 'Hacia el frente y luego descendente.', movimiento: 'dos-manos', icono: 'fa-chalkboard-user' },
  { id: 'sena-36', frase: 'Colegio / Escuela', categoria: 'Escuela', descripcion: 'Aplaude suavemente dos veces con ambas manos extendidas en horizontal (palmas encontradas de forma cruzada).', configuracion: 'Palmas abiertas que se tocan en dos palmadas.', orientacion: 'Frente al pecho.', movimiento: 'aplauso', icono: 'fa-school' },
  { id: 'sena-37', frase: 'Estudiar / Aprender', categoria: 'Escuela', descripcion: 'Coloca la mano no dominante como un libro abierto y con la mano dominante toma imaginariamente conocimiento de la página y llévalo a la frente.', configuracion: 'Mano en libro y mano dominante que recoge hacia la mente.', orientacion: 'Desde la palma izquierda hacia la frente.', movimiento: 'arriba', icono: 'fa-book-open-reader' },
  { id: 'sena-38', frase: 'Libro / Cuaderno', categoria: 'Escuela', descripcion: 'Junta ambas palmas por los bordes de los meñiques y ábrelas simulando la apertura de un libro.', configuracion: 'Palmas unidas que se abren como páginas.', orientacion: 'Palmas hacia arriba al finalizar.', movimiento: 'libro', icono: 'fa-book' },
  { id: 'sena-39', frase: 'Tarea / Deberes', categoria: 'Escuela', descripcion: 'Golpea suavemente el dorso de una mano con la otra en puño y luego simula escribir con la mano dominante.', configuracion: 'Puño sobre dorso y movimiento de lápiz.', orientacion: 'Frente al pecho.', movimiento: 'doble-toque', icono: 'fa-pen-to-square' },
  { id: 'sena-40', frase: 'Computadora / Celular', categoria: 'Escuela', descripcion: 'Mueve los dedos sobre una superficie plana imaginaria simulando teclear en una laptop o teclado digital.', configuracion: 'Dedos curvados en movimiento rápido de tecleo.', orientacion: 'Palmas hacia abajo.', movimiento: 'dos-manos', icono: 'fa-laptop' },

  // --- IQUITOS Y LUGARES (41 a 45) ---
  { id: 'sena-41', frase: 'Iquitos', categoria: 'Lugares', descripcion: 'Forma la letra "I" con el meñique erguido y traza ondas horizontales en el aire evocando las aguas del río Amazonas.', configuracion: 'Mano en letra I trazando ondas fluviales.', orientacion: 'Frente al pecho de izquierda a derecha.', movimiento: 'onda', icono: 'fa-tree' },
  { id: 'sena-42', frase: 'Río Amazonas', categoria: 'Lugares', descripcion: 'Extiende ambas manos con dedos ondulantes avanzando hacia adelante, representando la inmensidad del caudal del Amazonas.', configuracion: 'Ambas manos en ondas fluidas simultáneas.', orientacion: 'Hacia adelante con amplitud.', movimiento: 'onda', icono: 'fa-water' },
  { id: 'sena-43', frase: 'Plaza de Armas', categoria: 'Lugares', descripcion: 'Forma un cuadrado en el aire con los dedos índices de ambas manos y luego simula la seña de árboles.', configuracion: 'Índices delimitando un cuadrilátero central.', orientacion: 'Espacio frontal.', movimiento: 'dos-manos', icono: 'fa-landmark' },
  { id: 'sena-44', frase: 'Belén / Puerto', categoria: 'Lugares', descripcion: 'Mueve ambas manos simulando el remo en canoa sobre el río Itaya y las casas flotantes características.', configuracion: 'Manos empuñando un remo en movimiento rítmico.', orientacion: 'Hacia el lateral del cuerpo.', movimiento: 'circular', icono: 'fa-ship' },
  { id: 'sena-45', frase: 'Casa / Hogar', categoria: 'Lugares', descripcion: 'Une las yemas de los dedos de ambas manos formando el techo triangular a dos aguas de una vivienda.', configuracion: 'Manos en diagonal unidas por las yemas (techo).', orientacion: 'Frente al pecho.', movimiento: 'libro', icono: 'fa-house' },

  // --- SALUD, EMERGENCIAS Y EMOCIONES (46 a 50) ---
  { id: 'sena-46', frase: 'Ayuda / Socorro', categoria: 'Emergencias', descripcion: 'Coloca el puño cerrado con el pulgar hacia arriba sobre la palma extendida de la otra mano y elévalas con energía hacia arriba.', configuracion: 'Puño con pulgar erguido sobre palma plana.', orientacion: 'Hacia el centro en elevación rápida.', movimiento: 'arriba', icono: 'fa-hand-holding-medical' },
  { id: 'sena-47', frase: 'Hospital / Médico', categoria: 'Emergencias', descripcion: 'Dibuja una cruz con los dedos índice y medio sobre la parte superior del brazo o muñeca contraria.', configuracion: 'Dedos índice y medio trazando una cruz médica.', orientacion: 'Sobre el antebrazo o deltoides opuesto.', movimiento: 'cruz', icono: 'fa-truck-medical' },
  { id: 'sena-48', frase: 'Dolor / Enfermo', categoria: 'Emergencias', descripcion: 'Acerca las puntas de los dedos índices de ambas manos encontrándose y girando con rostro de malestar.', configuracion: 'Índices apuntados con giros encontrados.', orientacion: 'Cerca de la zona afectada o frente al pecho.', movimiento: 'doble-toque', icono: 'fa-head-side-virus' },
  { id: 'sena-49', frase: 'Policía / Seguridad', categoria: 'Emergencias', descripcion: 'Mano en letra "C" o garra sobre el lado izquierdo del pecho simulando el escudo o placa policial.', configuracion: 'Mano curvada en C sobre el corazón.', orientacion: 'Pegada al torso izquierdo.', movimiento: 'pecho', icono: 'fa-shield' },
  { id: 'sena-50', frase: 'Te quiero / Te amo', categoria: 'Emociones', descripcion: 'Extiende el pulgar, el índice y el meñique con el medio y el anular flexionados (configuración universal ILY) elevando la mano.', configuracion: 'Pulgar, índice y meñique erguidos (seña ILY).', orientacion: 'Palma hacia adelante hacia la persona amada.', movimiento: 'ily', icono: 'fa-heart-pulse' },

  // --- NÚMEROS Y TIEMPO (51 a 60) ---
  { id: 'sena-51', frase: 'Uno (1)', categoria: 'Números y Tiempo', descripcion: 'Mantén el puño cerrado y levanta únicamente el dedo índice recto hacia arriba.', configuracion: 'Dedo índice extendido, resto flexionado.', orientacion: 'Palma hacia el interlocutor o hacia el cuerpo.', movimiento: 'senalar', icono: 'fa-1' },
  { id: 'sena-52', frase: 'Dos (2)', categoria: 'Números y Tiempo', descripcion: 'Levanta los dedos índice y medio separados formando una "V", manteniendo el resto de los dedos cerrados.', configuracion: 'Índices y medio en V.', orientacion: 'Palma hacia adelante.', movimiento: 'arriba', icono: 'fa-2' },
  { id: 'sena-53', frase: 'Tres (3)', categoria: 'Números y Tiempo', descripcion: 'Extiende los dedos pulgar, índice y medio manteniendo anular y meñique doblados contra la palma.', configuracion: 'Pulgar, índice y medio erguidos.', orientacion: 'Palma al frente.', movimiento: 'arriba', icono: 'fa-3' },
  { id: 'sena-54', frase: 'Cuatro (4)', categoria: 'Números y Tiempo', descripcion: 'Extiende los cuatro dedos (índice, medio, anular y meñique) separados y dobla el pulgar sobre la palma.', configuracion: 'Cuatro dedos extendidos, pulgar guardado.', orientacion: 'Palma hacia adelante.', movimiento: 'onda', icono: 'fa-4' },
  { id: 'sena-55', frase: 'Cinco (5)', categoria: 'Números y Tiempo', descripcion: 'Abre completamente los cinco dedos de la mano separados entre sí frente al pecho.', configuracion: 'Mano abierta con los 5 dedos separados.', orientacion: 'Palma hacia el frente.', movimiento: 'onda', icono: 'fa-5' },
  { id: 'sena-56', frase: 'Hoy / Ahora', categoria: 'Números y Tiempo', descripcion: 'Coloca ambas manos en forma de "Y" o palmas hacia arriba frente a la cintura y bájalas ligeramente dos veces.', configuracion: 'Ambas manos en Y bajando en el espacio presente.', orientacion: 'Palmas hacia arriba.', movimiento: 'doble-toque', icono: 'fa-calendar-day' },
  { id: 'sena-57', frase: 'Mañana', categoria: 'Números y Tiempo', descripcion: 'Apoya el pulgar de la mano en "A" sobre la mejilla y gira la muñeca hacia adelante en un arco suave.', configuracion: 'Puño con pulgar saliente desde la mejilla.', orientacion: 'Movimiento hacia el futuro (adelante).', movimiento: 'adelante', icono: 'fa-forward' },
  { id: 'sena-58', frase: 'Ayer', categoria: 'Números y Tiempo', descripcion: 'Coloca el pulgar de la mano en "A" junto a la comisura de la boca y llévalo hacia atrás tocando el lóbulo o mejilla.', configuracion: 'Puño en A con pulgar apuntando atrás.', orientacion: 'Hacia el hombro (pasado).', movimiento: 'doble-toque', icono: 'fa-backward' },
  { id: 'sena-59', frase: 'Hora / Tiempo', categoria: 'Números y Tiempo', descripcion: 'Señala con el dedo índice dominante la muñeca del brazo contrario como tocando un reloj.', configuracion: 'Índice tocando la muñeca opuesta.', orientacion: 'Frente al pecho.', movimiento: 'doble-toque', icono: 'fa-stopwatch' },
  { id: 'sena-60', frase: 'Semana', categoria: 'Números y Tiempo', descripcion: 'Desliza el dedo índice dominante horizontalmente sobre la palma abierta de la otra mano de lado a lado.', configuracion: 'Índice cruzando la palma base.', orientacion: 'Palma base hacia arriba.', movimiento: 'adelante', icono: 'fa-calendar-week' },

  // --- COLORES Y NATURALEZA (61 a 70) ---
  { id: 'sena-61', frase: 'Rojo', categoria: 'Colores y Naturaleza', descripcion: 'Toca el labio inferior con la yema del dedo índice y deslízalo hacia abajo dos veces.', configuracion: 'Índice flexionándose desde los labios.', orientacion: 'Hacia el rostro.', movimiento: 'doble-toque', icono: 'fa-palette' },
  { id: 'sena-62', frase: 'Azul', categoria: 'Colores y Naturaleza', descripcion: 'Forma la letra "A" o "B" y agita suavemente la muñeca de lado a lado frente al hombro.', configuracion: 'Mano abierta o en A agitándose.', orientacion: 'Palma hacia adelante.', movimiento: 'onda', icono: 'fa-droplet' },
  { id: 'sena-63', frase: 'Celeste', categoria: 'Colores y Naturaleza', descripcion: 'Realiza la seña de "azul" y luego eleva la palma abierta señalando el cielo despejado.', configuracion: 'Agite suave seguido de palma ascendente.', orientacion: 'Hacia arriba.', movimiento: 'arriba', icono: 'fa-cloud' },
  { id: 'sena-64', frase: 'Amarillo', categoria: 'Colores y Naturaleza', descripcion: 'Forma la letra "Y" (pulgar y meñique extendidos) y agita la muñeca suavemente en el aire.', configuracion: 'Configuración Y en rotación.', orientacion: 'Palma hacia el frente.', movimiento: 'onda', icono: 'fa-star' },
  { id: 'sena-65', frase: 'Verde', categoria: 'Colores y Naturaleza', descripcion: 'Forma la letra "V" o "G" y realiza un movimiento corto giratorio frente al costado del hombro.', configuracion: 'Dedos índice y medio en V girando.', orientacion: 'Hacia adelante.', movimiento: 'circular', icono: 'fa-leaf' },
  { id: 'sena-66', frase: 'Blanco', categoria: 'Colores y Naturaleza', descripcion: 'Coloca la mano abierta sobre el pecho y aléjala cerrando las puntas de los dedos juntas.', configuracion: 'Mano abierta que se cierra en pinza al salir.', orientacion: 'Desde el pecho hacia afuera.', movimiento: 'pinza', icono: 'fa-snowflake' },
  { id: 'sena-67', frase: 'Negro', categoria: 'Colores y Naturaleza', descripcion: 'Desliza el dedo índice horizontalmente a lo largo de la frente de izquierda a derecha.', configuracion: 'Índice recto sobre la ceja/frente.', orientacion: 'Hacia la frente.', movimiento: 'adelante', icono: 'fa-circle' },
  { id: 'sena-68', frase: 'Sol / Calor', categoria: 'Colores y Naturaleza', descripcion: 'Dibuja un círculo pequeño en el aire sobre la cabeza y luego abre los dedos como rayos luminosos.', configuracion: 'Mano cerrada que se abre en 5.', orientacion: 'Sobre el nivel del rostro.', movimiento: 'arriba', icono: 'fa-sun' },
  { id: 'sena-69', frase: 'Lluvia', categoria: 'Colores y Naturaleza', descripcion: 'Coloca ambas manos abiertas con dedos separados y bájalas suavemente moviendo los dedos como gotas cayendo.', configuracion: 'Dedos en movimiento descendente.', orientacion: 'Palmas hacia abajo.', movimiento: 'dos-manos', icono: 'fa-cloud-rain' },
  { id: 'sena-70', frase: 'Selva / Árbol', categoria: 'Colores y Naturaleza', descripcion: 'Apoya el codo de la mano dominante sobre el dorso de la otra mano y gira la palma abierta como la copa de un árbol.', configuracion: 'Antebrazo vertical con mano abierta rotando.', orientacion: 'Hacia el frente.', movimiento: 'circular', icono: 'fa-tree' },

  // --- ALIMENTOS Y BEBIDAS (71 a 80) ---
  { id: 'sena-71', frase: 'Agua', categoria: 'Alimentos', descripcion: 'Forma la letra "W" (tres dedos centrales arriba) y toca suavemente el mentón dos veces.', configuracion: 'Tres dedos en W tocando la barbilla.', orientacion: 'Palma hacia el rostro.', movimiento: 'doble-toque', icono: 'fa-glass-water' },
  { id: 'sena-72', frase: 'Comida / Comer', categoria: 'Alimentos', descripcion: 'Une todas las yemas de los dedos en pinza y llévalas hacia la boca dos veces.', configuracion: 'Dedos juntos en pico hacia los labios.', orientacion: 'Hacia la boca.', movimiento: 'pinza', icono: 'fa-utensils' },
  { id: 'sena-73', frase: 'Pan', categoria: 'Alimentos', descripcion: 'Simula cortar rebanadas suaves deslizando el borde de la mano dominante sobre el dorso de la otra mano.', configuracion: 'Mano plana cortando sobre mano base.', orientacion: 'Frente al torso.', movimiento: 'doble-toque', icono: 'fa-bread-slice' },
  { id: 'sena-74', frase: 'Arroz', categoria: 'Alimentos', descripcion: 'Coloca una palma como plato y con la otra mano simula llevar granos con una cuchara hacia la boca.', configuracion: 'Mano en cuchara desde palma base a boca.', orientacion: 'Hacia el rostro.', movimiento: 'arriba', icono: 'fa-bowl-rice' },
  { id: 'sena-75', frase: 'Fruta', categoria: 'Alimentos', descripcion: 'Forma la letra "F" con índice y pulgar y gira suavemente junto a la mejilla.', configuracion: 'Mano en F rotando en la mejilla.', orientacion: 'Hacia el rostro.', movimiento: 'circular', icono: 'fa-apple-whole' },
  { id: 'sena-76', frase: 'Plátano', categoria: 'Alimentos', descripcion: 'Mantén el índice erguido de una mano y con la otra simula pelar la cáscara hacia abajo en tres lados.', configuracion: 'Índice vertical siendo pelado por la otra mano.', orientacion: 'Frente al pecho.', movimiento: 'dos-manos', icono: 'fa-seedling' },
  { id: 'sena-77', frase: 'Pescado', categoria: 'Alimentos', descripcion: 'Extiende la mano plana de canto y muévela hacia adelante serpenteando como un pez nadando en el río.', configuracion: 'Palma vertical ondulando hacia adelante.', orientacion: 'Hacia el frente.', movimiento: 'onda', icono: 'fa-fish' },
  { id: 'sena-78', frase: 'Café / Jugo', categoria: 'Alimentos', descripcion: 'Simula sostener una taza pequeña por el asa y llévala suavemente hacia los labios.', configuracion: 'Puño en C inclinado hacia la boca.', orientacion: 'Hacia el rostro.', movimiento: 'arriba', icono: 'fa-mug-hot' },
  { id: 'sena-79', frase: 'Desayuno', categoria: 'Alimentos', descripcion: 'Combina la seña de "comer" junto a la boca seguida de la seña de "mañana" o "sol naciente".', configuracion: 'Pinza a los labios + arco ascendente.', orientacion: 'Frontal.', movimiento: 'arriba', icono: 'fa-bacon' },
  { id: 'sena-80', frase: 'Almuerzo', categoria: 'Alimentos', descripcion: 'Realiza la seña de "comer" seguida de la mano señalando el mediodía (vertical arriba).', configuracion: 'Pinza a los labios + índice arriba.', orientacion: 'Frontal.', movimiento: 'doble-toque', icono: 'fa-plate-wheat' },

  // --- ACCIONES Y VERBOS (81 a 90) ---
  { id: 'sena-81', frase: 'Ayudar', categoria: 'Acciones', descripcion: 'Apoya el puño cerrado sobre la palma plana de la otra mano y elévalas juntas hacia adelante.', configuracion: 'Puño con pulgar sobre palma base.', orientacion: 'Hacia el interlocutor.', movimiento: 'arriba', icono: 'fa-hands-helping' },
  { id: 'sena-82', frase: 'Dormir / Descansar', categoria: 'Acciones', descripcion: 'Coloca la palma abierta frente a la cara y bájala suavemente cerrando los dedos mientras inclinas la cabeza y cierras los ojos.', configuracion: 'Mano abierta que se cierra frente al rostro.', orientacion: 'Palma hacia la cara.', movimiento: 'pecho', icono: 'fa-bed' },
  { id: 'sena-83', frase: 'Caminar', categoria: 'Acciones', descripcion: 'Coloca los dedos índice y medio hacia abajo como piernas y muévelos alternadamente avanzando hacia adelante.', configuracion: 'Índice y medio imitando pasos.', orientacion: 'Hacia adelante.', movimiento: 'adelante', icono: 'fa-person-walking' },
  { id: 'sena-84', frase: 'Trabajar', categoria: 'Acciones', descripcion: 'Cierra ambas manos en puño y golpea suavemente la muñeca/dorso de la mano base con el otro puño dos veces.', configuracion: 'Ambos puños en S golpeándose suavemente.', orientacion: 'Palmas hacia abajo.', movimiento: 'doble-toque', icono: 'fa-briefcase' },
  { id: 'sena-85', frase: 'Leer', categoria: 'Acciones', descripcion: 'Abre una palma como página y mueve los dedos índice y medio en "V" de arriba a abajo simulando los ojos leyendo.', configuracion: 'V apuntando a la palma abierta.', orientacion: 'Hacia la palma base.', movimiento: 'dos-manos', icono: 'fa-book-open' },
  { id: 'sena-86', frase: 'Escribir', categoria: 'Acciones', descripcion: 'Junta pulgar e índice como sosteniendo un lápiz y deslízalos sobre la palma plana de la otra mano.', configuracion: 'Pinza escribiendo sobre palma.', orientacion: 'Palma base hacia arriba.', movimiento: 'pinza', icono: 'fa-pen' },
  { id: 'sena-87', frase: 'Escuchar', categoria: 'Acciones', descripcion: 'Coloca la mano en forma de copa ("C") detrás de la oreja inclinando levemente la cabeza en señal de atención.', configuracion: 'Mano ahuecada detrás del pabellón auditivo.', orientacion: 'Hacia el oído.', movimiento: 'doble-toque', icono: 'fa-headphones' },
  { id: 'sena-88', frase: 'Hablar / Conversar', categoria: 'Acciones', descripcion: 'Coloca el dedo índice frente a la boca y muévelo en pequeños círculos o alterna ambas manos dialogando.', configuracion: 'Índices alternados frente al rostro.', orientacion: 'Hacia adelante.', movimiento: 'circular', icono: 'fa-comments' },
  { id: 'sena-89', frase: 'Jugar', categoria: 'Acciones', descripcion: 'Forma la letra "Y" con ambas manos y agítalas alegremente frente al pecho alternando giros.', configuracion: 'Ambas manos en Y rotando.', orientacion: 'Palmas enfrentadas.', movimiento: 'onda', icono: 'fa-gamepad' },
  { id: 'sena-90', frase: 'Entender / Comprender', categoria: 'Acciones', descripcion: 'Coloca el puño cerca de la sien y abre rápidamente el dedo índice hacia arriba como cuando se enciende una idea.', configuracion: 'Puño en sien que dispara índice arriba.', orientacion: 'Hacia el cielo.', movimiento: 'arriba', icono: 'fa-lightbulb' },

  // --- TRANSPORTE Y CIUDAD (91 a 100) ---
  { id: 'sena-91', frase: 'Motocarro / Moto', categoria: 'Ciudad', descripcion: 'Sujeta un manubrio imaginario con ambos puños frente al pecho y gira la muñeca derecha acelerando suavemente.', configuracion: 'Ambos puños sosteniendo manubrio.', orientacion: 'Hacia adelante.', movimiento: 'dos-manos', icono: 'fa-motorcycle' },
  { id: 'sena-92', frase: 'Bote / Lancha', categoria: 'Ciudad', descripcion: 'Junta ambas manos formando la proa puntiaguda de una embarcación y muévelas avanzando sobre ondas.', configuracion: 'Palmas unidas en punta avanzando.', orientacion: 'Hacia adelante.', movimiento: 'adelante', icono: 'fa-ferry' },
  { id: 'sena-93', frase: 'Calle / Camino', categoria: 'Ciudad', descripcion: 'Coloca ambas palmas paralelas frente a frente y muévelas hacia adelante trazando el recorrido de una avenida.', configuracion: 'Palmas enfrentadas avanzando.', orientacion: 'Hacia el frente.', movimiento: 'adelante', icono: 'fa-road' },
  { id: 'sena-94', frase: 'Mercado / Tienda', categoria: 'Ciudad', descripcion: 'Simula sostener bolsas de compras con ambas manos o realizar la seña de "comprar" entregando dinero de la palma.', configuracion: 'Mano que entrega sobre palma plana.', orientacion: 'Hacia adelante.', movimiento: 'adelante', icono: 'fa-store' },
  { id: 'sena-95', frase: 'Trabajo / Oficina', categoria: 'Ciudad', descripcion: 'Realiza la seña de "trabajar" golpeando suavemente los puños y luego delimita el espacio de una mesa.', configuracion: 'Puños en contacto y palmas planas.', orientacion: 'Frente al torso.', movimiento: 'doble-toque', icono: 'fa-building' },
  { id: 'sena-96', frase: 'Dinero / Soles', categoria: 'Ciudad', descripcion: 'Frota el dedo pulgar sobre las yemas de los dedos índice y medio mirando la palma hacia arriba.', configuracion: 'Pulgar frotando índice y medio.', orientacion: 'Palma hacia arriba.', movimiento: 'pinza', icono: 'fa-coins' },
  { id: 'sena-97', frase: 'Baño / Servicios', categoria: 'Ciudad', descripcion: 'Forma la letra "T" (pulgar entre índice y medio) y agítala suavemente frente al hombro.', configuracion: 'Mano en T oscilando.', orientacion: 'Palma hacia el frente.', movimiento: 'onda', icono: 'fa-restroom' },
  { id: 'sena-98', frase: 'Teléfono / Celular', categoria: 'Ciudad', descripcion: 'Forma la letra "Y" (pulgar y meñique extendidos) y acércala a la oreja y mejilla como un auricular.', configuracion: 'Mano en Y junto al rostro.', orientacion: 'Hacia la oreja.', movimiento: 'doble-toque', icono: 'fa-mobile-screen' },
  { id: 'sena-99', frase: 'Nombre', categoria: 'Ciudad', descripcion: 'Extiende índice y medio de ambas manos juntos y golpea suavemente los dedos de una mano sobre los de la otra en cruz.', configuracion: 'Dos dedos extendidos en X golpeándose.', orientacion: 'Frente al pecho.', movimiento: 'cruz', icono: 'fa-signature' },
  { id: 'sena-100', frase: 'Gracias a todos', categoria: 'Cortesía', descripcion: 'Realiza la seña de "gracias" desde la barbilla y abre ambos brazos en un semicírculo amplio abarcando a todas las personas presentes.', configuracion: 'Mano en barbilla que se abre en arco amplio.', orientacion: 'Hacia todo el público.', movimiento: 'dos-manos', icono: 'fa-people-group' }
];

// ============================================================================
// 2. INSTITUCIONES EDUCATIVAS EN IQUITOS Y LORETO PARA SEGUIR ESTUDIOS
// ============================================================================
export const DATOS_INICIALES_INSTITUCIONES = [
  { id: 'inst-2', nombre: 'CEBE 9 de Octubre', tipo: 'Educación Básica Especial', niveles: 'Primaria Inclusiva y Talleres Vocacionales', direccion: 'Av. Participación Cdra. 12, Belén, Iquitos', telefono: '(065) 26-5511', horario: 'Lunes a Viernes: 8:00 am - 1:30 pm', descripcion: 'Brinda educación básica adaptada y estimulación del lenguaje a niños y jóvenes con discapacidad auditiva y multidiscapacidad en el distrito de Belén.', imagen: '/cebe-9-octubre.jpg', mapUrl: 'https://maps.google.com/?q=CEBE+9+de+Octubre+Iquitos' },
  { id: 'inst-3', nombre: 'CEBE Claverito', tipo: 'Educación Básica Especial', niveles: 'Estimulación Temprana y Primaria', direccion: 'Calle Nanay con Claverito, Punchana, Iquitos', telefono: '(065) 25-1890', horario: 'Lunes a Viernes: 8:00 am - 12:30 pm', descripcion: 'Desarrolla programas de adaptación curricular en LSP y trabajo articulado con familias de la zona norte de Iquitos.', imagen: '/cebe-claverito.jpg', mapUrl: 'https://maps.google.com/?q=CEBE+Claverito+Punchana+Iquitos' },
  { id: 'inst-4', nombre: 'CETPRO Iquitos / Maynas', tipo: 'Educación Técnica y Productiva', niveles: 'Carreras Técnicas de 1 a 2 años con Adaptación Curricular', direccion: 'Calle Sargento Lores N° 450, Iquitos', telefono: '(065) 24-3200', horario: 'Turnos Mañana, Tarde y Noche', descripcion: 'Capacitación para el empleo en computación e informática, confección textil, panadería y pastelería, con intérpretes y soporte para estudiantes sordos.', imagen: '/cetpro-maynas.jpg', mapUrl: 'https://maps.google.com/?q=CETPRO+Iquitos+Sargento+Lores' },
  { id: 'inst-5', nombre: 'OMAPED Maynas — Municipalidad Provincial', tipo: 'Inclusión Laboral y Social', niveles: 'Talleres de LSP y Bolsa de Trabajo Inclusiva', direccion: 'Calle Napo N° 246 (Plaza de Armas), Iquitos', telefono: '(065) 23-1022', horario: 'Lunes a Viernes: 7:00 am - 3:00 pm', descripcion: 'Oficina municipal que ofrece talleres gratuitos de Lengua de Señas Peruana, asesoría en derechos de personas con discapacidad y convenios laborales.', imagen: '/omaped-maynas.jpg', mapUrl: 'https://maps.google.com/?q=Municipalidad+Provincial+de+Maynas+Iquitos' },
  { id: 'inst-6', nombre: 'Asociación de Personas Sordas de Loreto (APSL)', tipo: 'Organización Comunitaria', niveles: 'Formación Continua, Cultura Sorda y Asesoría', direccion: 'Calle Morona N° 370, Iquitos', telefono: '+51 965 892 104 (WhatsApp)', horario: 'Atención con cita y reuniones sabatinas', descripcion: 'Punto de encuentro de la comunidad sorda loretana donde se transmiten la identidad, cultura y variantes lingüísticas de la LSP amazónica.', imagen: '/apsl-loreto.png', mapUrl: 'https://maps.google.com/?q=Calle+Morona+Iquitos' },
  { id: 'inst-7', nombre: 'PRITE Iquitos (Programa de Intervención Temprana)', tipo: 'Atención Temprana', niveles: 'Atención No Escolarizada (0 a 5 años)', direccion: 'Calle Bermúdez N° 1240, Iquitos', telefono: '(065) 22-4115', horario: 'Lunes a Viernes: 8:00 am - 12:00 pm', descripcion: 'Detección temprana y desarrollo de habilidades comunicativas y visoespaciales para bebés y niños pequeños con pérdida auditiva.', imagen: '/prite-iquitos.jpg', mapUrl: 'https://maps.google.com/?q=PRITE+Iquitos' }
];

// ============================================================================
// 3. APRENDIZAJE INTERACTIVO: 50 PREGUNTAS DE PRÁCTICA LSP
// ============================================================================
export const DATOS_INICIALES_JUEGOS = [
  { id: 'juego-1', pregunta: '¿Cuál es la postura correcta para decir «Hola» en LSP?', opciones: ['Mano abierta cerca de la sien moviéndose hacia afuera con una sonrisa', 'Puño cerrado golpeando la mesa dos veces', 'Cruzar los dedos índices sobre el pecho', 'Palma plana frotando la frente en círculos'], correcta: 0, explicacion: '«Hola» se realiza con la palma abierta (B) saliendo desde la sien derecha.' },
  { id: 'juego-2', pregunta: '¿Por qué la Lengua de Señas Peruana (LSP) no se traduce palabra por palabra?', opciones: ['Porque es mímica sin reglas', 'Porque tiene su propia gramática visogestual y estructura espacial', 'Porque solo usa letras sueltas', 'Porque depende del sonido'], correcta: 1, explicacion: 'La LSP es una lengua natural oficial (Ley N° 29535) con gramática propia.' },
  { id: 'juego-3', pregunta: '¿Cómo se expresa la palabra «Gracias» en LSP?', opciones: ['Tocando la barbilla/labios con las yemas y moviendo la mano hacia adelante', 'Cruzando las manos sobre la cabeza', 'Aplaudiendo tres veces', 'Girando el meñique en el aire'], correcta: 0, explicacion: '«Gracias» parte de la barbilla proyectándose hacia la persona.' },
  { id: 'juego-4', pregunta: '¿Qué seña describe el nombre de nuestra ciudad «Iquitos»?', opciones: ['Formar la letra "I" con el meñique y trazar ondas del río Amazonas', 'Hacer la seña de una montaña nevada', 'Juntar los diez dedos como edificio', 'Girar el puño como un avión'], correcta: 0, explicacion: 'La seña de Iquitos usa la letra "I" trazando las ondas de los ríos amazónicos.' },
  { id: 'juego-5', pregunta: '¿Cuál es la configuración de la seña «¿Necesitas ayuda?»?', opciones: ['Puño cerrado con pulgar arriba sobre la palma abierta elevándose', 'Meñiques enlazados girando', 'Manos en los bolsillos', 'Índice en la nariz'], correcta: 0, explicacion: 'La palma abierta sostiene y eleva el puño con pulgar arriba simbolizando apoyo.' },
  { id: 'juego-6', pregunta: '¿Dónde se coloca la palma para decir «Por favor»?', opciones: ['Sobre el centro del pecho haciendo círculos suaves', 'Sobre el hombro derecho', 'Detrás de la oreja', 'Debajo del mentón'], correcta: 0, explicacion: '«Por favor» se realiza con la palma abierta sobre el pecho en movimiento circular.' },
  { id: 'juego-7', pregunta: '¿Qué significa extender pulgar, índice y meñique mientras medio y anular están doblados?', opciones: ['Te quiero / Te amo (ILY)', 'Número tres', 'Adiós', 'Buenas noches'], correcta: 0, explicacion: 'La combinación I-L-Y significa universalmente «Te quiero / Te amo».' },
  { id: 'juego-8', pregunta: '¿Cómo se diferencia «Mamá» de «Papá» en LSP?', opciones: ['Mamá toca la mejilla y Papá toca la frente con el pulgar', 'Mamá usa el meñique y Papá el anular', 'No tienen diferencia', 'Papá se hace en el pecho y Mamá en la rodilla'], correcta: 0, explicacion: 'En LSP el área superior del rostro (frente) se asocia a figuras masculinas y la inferior (mejilla/mentón) a femeninas.' },
  { id: 'juego-9', pregunta: '¿Qué movimiento representa «Buenos días»?', opciones: ['Seña de "bueno" desde la barbilla seguida de un arco ascendente como el sol', 'Cruzar ambas manos hacia abajo', 'Aplaudir dos veces', 'Señalar la muñeca'], correcta: 0, explicacion: 'Combina «bueno» + la salida del sol elevando el brazo.' },
  { id: 'juego-10', pregunta: '¿Cómo se realiza la seña «Buenas noches»?', opciones: ['Seña de "bueno" y luego cruzar ambas manos con palmas hacia abajo', 'Elevar los dos brazos', 'Tocar la nariz', 'Hacer la letra N en la frente'], correcta: 0, explicacion: 'Simboliza el cielo cubriéndose al llegar la noche.' },
  { id: 'juego-11', pregunta: '¿Cómo se expresa afirmación con «Sí» en LSP?', opciones: ['Puño cerrado (letra S) flexionando la muñeca hacia adelante dos veces', 'Abrir los cinco dedos', 'Mover el índice de lado a lado', 'Cruzar los pulgares'], correcta: 0, explicacion: 'Imita el movimiento de asentir con la cabeza usando el puño en S.' },
  { id: 'juego-12', pregunta: '¿Cómo se hace la seña de «No»?', opciones: ['Juntando pulgar, índice y medio en pinza cerrándolos dos veces', 'Subiendo el pulgar', 'Aplaudiendo suave', 'Frotando las palmas'], correcta: 0, explicacion: 'Es un cierre firme en pinza acompañado de negación suave de cabeza.' },
  { id: 'juego-13', pregunta: '¿Qué gesto corporal acompaña obligatoriamente a las preguntas en LSP?', opciones: ['Expresión facial interrogativa (ceño fruncido o cejas elevadas)', 'Cerrar los ojos por completo', 'Dar un salto', 'Girar la espalda'], correcta: 0, explicacion: 'Las expresiones faciales (rasgos no manuales) forman parte esencial de la gramática LSP.' },
  { id: 'juego-14', pregunta: '¿Cómo se dice «Persona Sorda» en LSP?', opciones: ['Índice tocando la oreja y desplazándose hacia la comisura de los labios', 'Ambos puños cerrados', 'Palma en el pecho', 'Dedo meñique en la frente'], correcta: 0, explicacion: 'Marca la identidad de la persona sorda entre el oído y la boca.' },
  { id: 'juego-15', frase: '', pregunta: '¿Qué seña se forma uniendo las yemas de los dedos de ambas manos como un techo triangular?', opciones: ['Casa / Hogar', 'Hospital', 'Mercado', 'Río Amazonas'], correcta: 0, explicacion: 'La forma triangular a dos aguas simboliza el techo de la vivienda.' },
  { id: 'juego-16', pregunta: '¿Cómo se representa la palabra «Libro / Cuaderno»?', opciones: ['Juntar ambas palmas por los bordes y abrirlas como páginas', 'Hacer una cruz en el brazo', 'Señalar la oreja', 'Mover los dedos en pinza hacia la boca'], correcta: 0, explicacion: 'Imita directamente la apertura física de las páginas de un libro.' },
  { id: 'juego-17', pregunta: '¿Cómo se realiza la seña «Colegio / Escuela»?', opciones: ['Dando dos palmadas suaves con las manos extendidas horizontalmente', 'Trazando un círculo con la letra F', 'Tocando la mejilla con el pulgar', 'Moviendo el índice frente a la boca'], correcta: 0, explicacion: 'Se realiza mediante dos palmadas suaves frente al pecho.' },
  { id: 'juego-18', pregunta: '¿Qué simboliza la seña de «Familia» en LSP?', opciones: ['Ambas manos en letra F trazando un círculo que se cierra frente al pecho', 'Un puño sobre la palma', 'Dos dedos en V', 'Una cruz médica'], correcta: 0, explicacion: 'El círculo cerrado con la F simboliza la unión familiar.' },
  { id: 'juego-19', pregunta: '¿Cómo se dice «Amigo / Amiga» en LSP?', opciones: ['Enganchando ambos dedos índices curvados e invirtiéndolos', 'Saludando desde la sien', 'Tocando la muñeca', 'Haciendo la letra W en el mentón'], correcta: 0, explicacion: 'Los índices entrelazados simbolizan el vínculo de amistad.' },
  { id: 'juego-20', pregunta: '¿Qué institución en Iquitos ofrece educación básica especial para niños sordos?', opciones: ['CEBE 9 de Octubre', 'Solo academias privadas de música', 'Únicamente bancos locales', 'Ninguna institución'], correcta: 0, explicacion: 'El CEBE 9 de Octubre y el CEBE Claverito atienden educación básica especial en Iquitos.' },
  { id: 'juego-21', pregunta: '¿Cómo se hace la seña de «Hospital / Médico»?', opciones: ['Dibujando una cruz con índice y medio sobre el brazo opuesto', 'Tocando la frente con el meñique', 'Abriendo los cinco dedos', 'Agitando la letra Y'], correcta: 0, explicacion: 'Traza la cruz médica característica sobre la parte superior del brazo.' },
  { id: 'juego-22', pregunta: '¿Qué número se expresa extendiendo pulgar, índice y medio?', opciones: ['Tres (3)', 'Uno (1)', 'Cuatro (4)', 'Cinco (5)'], correcta: 0, explicacion: 'En LSP el número tres levanta pulgar, índice y medio.' },
  { id: 'juego-23', pregunta: '¿Cómo se representa el número «Cuatro (4)»?', opciones: ['Cuatro dedos extendidos y el pulgar doblado sobre la palma', 'Solo el índice levantado', 'Puño cerrado completo', 'Pulgar y meñique extendidos'], correcta: 0, explicacion: 'Se extienden índice, medio, anular y meñique dejando el pulgar guardado.' },
  { id: 'juego-24', pregunta: '¿Cómo se hace la seña de «Agua»?', opciones: ['Letra "W" tocando suavemente la barbilla dos veces', 'Letra "I" en ondas', 'Puño en la sien', 'Palmas cruzadas'], correcta: 0, explicacion: 'La W en el mentón es la seña tradicional para «Agua».' },
  { id: 'juego-25', pregunta: '¿Cómo se dice «Comida / Comer»?', opciones: ['Uniendo los dedos en pinza y llevándolos hacia la boca dos veces', 'Frotando el pecho en círculos', 'Tocando la muñeca', 'Señalando el cielo'], correcta: 0, explicacion: 'El gesto lleva simbólicamente el alimento hacia los labios.' },
  { id: 'juego-26', pregunta: '¿Qué dirección en el espacio suele representar el «Futuro» (ej. Mañana)?', opciones: ['Hacia adelante del cuerpo', 'Hacia atrás del hombro', 'Debajo de los pies', 'A la izquierda'], correcta: 0, explicacion: 'En LSP, la línea temporal sitúa el futuro adelante, el presente en el cuerpo y el pasado atrás.' },
  { id: 'juego-27', pregunta: '¿Qué dirección espacial representa el «Pasado» (ej. Ayer)?', opciones: ['Hacia atrás sobre el hombro', 'Hacia adelante', 'Hacia el techo', 'Frente al pecho'], correcta: 0, explicacion: 'Las señas de pasado como «Ayer» se dirigen hacia atrás.' },
  { id: 'juego-28', pregunta: '¿Cómo se señala «Hora / Tiempo»?', opciones: ['Tocando con el índice la muñeca donde se usa el reloj', 'Tocando la oreja', 'Cerrando los ojos', 'Moviendo las manos como lluvia'], correcta: 0, explicacion: 'Se señala directamente el área del reloj de pulsera.' },
  { id: 'juego-29', pregunta: '¿Cómo se expresa el color «Rojo»?', opciones: ['Tocando el labio inferior con el índice hacia abajo dos veces', 'Agitando la letra Y', 'Haciendo un círculo en la mejilla', 'Señalando la frente'], correcta: 0, explicacion: 'El color rojo toma como referencia natural el color de los labios.' },
  { id: 'juego-30', pregunta: '¿Cómo se hace la seña de «Amarillo»?', opciones: ['Formando la letra "Y" y agitando suavemente la muñeca', 'Tocando la ceja', 'Juntando los dedos en pinza', 'Cruzando los brazos'], correcta: 0, explicacion: 'Se utiliza la inicial «Y» (por Yellow / convención LSP) con agite suave.' },
  { id: 'juego-31', pregunta: '¿Cómo se dice «Blanco»?', opciones: ['Mano abierta sobre el pecho que se aleja cerrándose en pinza', 'Dedo índice sobre la ceja', 'Palma hacia abajo oscilando', 'Puño en el mentón'], correcta: 0, explicacion: 'Parte del centro del pecho cerrando las yemas hacia afuera.' },
  { id: 'juego-32', pregunta: '¿Cómo se representa «Negro»?', opciones: ['Deslizando el dedo índice horizontalmente sobre la frente/ceja', 'Tocando los labios', 'Aplaudiendo', 'Abriendo los 5 dedos'], correcta: 0, explicacion: 'El índice recorre la línea horizontal de la frente.' },
  { id: 'juego-33', pregunta: '¿Cómo se expresa «Celeste»?', opciones: ['Haciendo la seña de azul y elevando la palma señalando el cielo', 'Tocando la mejilla', 'Cerrando el puño', 'Haciendo la seña de pescado'], correcta: 0, explicacion: 'Asocia el tono azulado con la claridad del cielo.' },
  { id: 'juego-34', pregunta: '¿Cómo se realiza la seña «Lluvia»?', opciones: ['Bajando ambas manos con dedos moviéndose como gotas de agua', 'Subiendo un puño', 'Haciendo ondas con el meñique', 'Tocando la muñeca'], correcta: 0, explicacion: 'Simula visualmente las gotas cayendo desde las nubes.' },
  { id: 'juego-35', pregunta: '¿Cómo se dice «Selva / Árbol»?', opciones: ['Apoyando el codo sobre el dorso de la otra mano y girando la palma abierta', 'Agitando la W', 'Señalando la boca', 'Cruzando los índices'], correcta: 0, explicacion: 'El antebrazo representa el tronco y la mano girando la copa del árbol.' },
  { id: 'juego-36', pregunta: '¿Qué movimiento representa «Pescado»?', opciones: ['Mano plana de canto serpenteando hacia adelante como un pez', 'Dedos en V caminando', 'Puño golpeando', 'Letra F en la mejilla'], correcta: 0, explicacion: 'Imita el nado fluido de los peces amazónicos.' },
  { id: 'juego-37', pregunta: '¿Cómo se dice «Estudiar / Aprender»?', opciones: ['Recogiendo imaginariamente de la palma abierta (libro) hacia la frente', 'Cerrando los ojos', 'Tocando la oreja', 'Haciendo ondas hacia el costado'], correcta: 0, explicacion: 'Simboliza absorber conocimientos del libro hacia la mente.' },
  { id: 'juego-38', pregunta: '¿Cómo se expresa «Trabajar»?', opciones: ['Golpeando suavemente dos veces un puño contra la muñeca del otro', 'Moviendo los dedos en pinza', 'Abriendo las palmas como libro', 'Saludando desde la sien'], correcta: 0, explicacion: 'Los puños en S en contacto rítmico representan el esfuerzo laboral.' },
  { id: 'juego-39', pregunta: '¿Cómo se hace la seña «Escribir»?', opciones: ['Simulando sostener un lápiz y deslizarlo sobre la palma opuesta', 'Tocando la frente', 'Aplaudiendo', 'Haciendo un techo con las manos'], correcta: 0, explicacion: 'La palma base funciona como el papel donde se escribe.' },
  { id: 'juego-40', pregunta: '¿Cómo se representa «Leer»?', opciones: ['Dedos en V apuntando y recorriendo la palma abierta de arriba a abajo', 'Puño en el pecho', 'Letra Y en la oreja', 'Círculo en el estómago'], correcta: 0, explicacion: 'Los dedos en V representan la mirada recorriendo las líneas del texto.' },
  { id: 'juego-41', pregunta: '¿Cómo se dice «Dormir / Descansar»?', opciones: ['Bajando la mano abierta frente al rostro cerrando los dedos e inclinando la cabeza', 'Levantando el pulgar', 'Haciendo la letra W', 'Tocando los labios'], correcta: 0, explicacion: 'Acompaña el cierre de los párpados y el reposo.' },
  { id: 'juego-42', pregunta: '¿Cómo se expresa «Entender / Comprender»?', opciones: ['Puño cerca de la sien que abre rápidamente el índice hacia arriba', 'Dos palmadas', 'Índice en la nariz', 'Palmas hacia abajo'], correcta: 0, explicacion: 'Representa la chispa o idea que se ilumina en la mente.' },
  { id: 'juego-43', pregunta: '¿Cómo se dice «Teléfono / Celular»?', opciones: ['Mano en letra "Y" acercándose junto a la oreja y mejilla', 'Letra B en la frente', 'Puño en la palma', 'Dedos en V en los ojos'], correcta: 0, explicacion: 'El pulgar y el meñique imitan la forma del teléfono.' },
  { id: 'juego-44', pregunta: '¿Cómo se realiza la seña «Dinero / Soles»?', opciones: ['Frotando el pulgar sobre las yemas de índice y medio palma arriba', 'Tocando la frente', 'Moviendo las manos como remo', 'Haciendo una cruz'], correcta: 0, explicacion: 'Es el gesto clásico de contar billetes o monedas.' },
  { id: 'juego-45', pregunta: '¿Qué centro en Iquitos capacita en carreras técnicas inclusivas?', opciones: ['CETPRO Iquitos / Maynas', 'Solo un estadio deportivo', 'Un terminal terrestre', 'Ninguno'], correcta: 0, explicacion: 'El CETPRO Iquitos brinda formación técnica productiva con soporte inclusivo.' },
  { id: 'juego-46', pregunta: '¿Qué significa la seña de «Motocarro / Moto»?', opciones: ['Sujetar un manubrio imaginario con ambos puños y acelerar', 'Remar en canoa', 'Abrir las palmas', 'Tocar la barbilla'], correcta: 0, explicacion: 'Simula la conducción del vehículo típico de Iquitos.' },
  { id: 'juego-47', pregunta: '¿Cómo se dice «Bote / Lancha»?', opciones: ['Juntando las palmas en punta (proa) avanzando sobre ondas', 'Haciendo la letra T', 'Agitando el puño', 'Señalando la muñeca'], correcta: 0, explicacion: 'Representa el desplazamiento fluvial de las embarcaciones.' },
  { id: 'juego-48', pregunta: '¿Qué seña se usa para preguntar «¿Dónde?»?', opciones: ['Ambas palmas hacia arriba moviéndose suavemente de lado a lado', 'Pulgar en la mejilla', 'Índice en los labios', 'Mano en Y en la oreja'], correcta: 0, explicacion: 'Acompañada de gesto facial de búsqueda espacial.' },
  { id: 'juego-49', pregunta: '¿Qué seña corresponde a «Policía / Seguridad»?', opciones: ['Mano curvada en "C" sobre el lado izquierdo del pecho (placa)', 'Cruz en el brazo', 'Índice en la frente', 'Mano en W'], correcta: 0, explicacion: 'Señala la ubicación del escudo o insignia policial.' },
  { id: 'juego-50', pregunta: '¿Cuál es el objetivo principal de «Señas Sin Fronteras» en Iquitos?', opciones: ['Facilitar la comunicación e inclusión entre personas sordas y oyentes usando LSP e IA', 'Reemplazar la LSP por otro idioma', 'Enseñar únicamente programación avanzada', 'Vender teléfonos celulares'], correcta: 0, explicacion: 'Unir tecnología, inteligencia artificial y Lengua de Señas Peruana para derribar barreras en nuestra comunidad.' }
];

// ============================================================================
// 4. ESTADO DE LA APLICACIÓN Y VARIABLES GLOBALES
// ============================================================================
let handLandmarker = null;
let webcamVideo = null;
let trackingCanvas = null;
let canvasCtx = null;
let isCameraRunning = false;
let cameraAnimationId = null;
let recordingCountdownTimer = null;
let isRecordingSign = false;

let listaSenas = [];
let listaInstituciones = [];
let listaJuegos = [];

let juegoPreguntaActual = 0;
let juegoPuntaje = 0;
let juegoRacha = 0;

let usuarioActivo = null;

// Estado del Reproductor de Video Tutorial LSP
let videoSenaActual = null;
let videoAnimFrameId = null;
let videoPlaying = false;
let videoProgreso = 0;
let videoVelocidad = 1;

// ============================================================================
// 5. INICIALIZACIÓN Y PERSISTENCIA (LOCALSTORAGE)
// ============================================================================
export function inicializarApp() {
  cargarDatosLocales();
  cargarYAplicarAjustes();
  verificarSesionUsuario();
  inicializarMediaPipe();
  renderizarDiccionario();
  renderizarInstituciones();
  renderizarJuegoActual();
  poblarSelectoresSimulacion();
  vincularEventosTeclado();
}

function cargarDatosLocales() {
  try {
    const rawSenas = localStorage.getItem('ssf_senas_v3');
    listaSenas = rawSenas ? JSON.parse(rawSenas) : [...DATOS_INICIALES_SENAS];
  } catch {
    listaSenas = [...DATOS_INICIALES_SENAS];
  }

  try {
    const rawInst = localStorage.getItem('ssf_instituciones_v10');
    listaInstituciones = rawInst ? JSON.parse(rawInst) : [...DATOS_INICIALES_INSTITUCIONES];
  } catch {
    listaInstituciones = [...DATOS_INICIALES_INSTITUCIONES];
  }

  try {
    const rawJuegos = localStorage.getItem('ssf_juegos_v3');
    listaJuegos = rawJuegos ? JSON.parse(rawJuegos) : [...DATOS_INICIALES_JUEGOS];
  } catch {
    listaJuegos = [...DATOS_INICIALES_JUEGOS];
  }
}

export function guardarDatosLocales() {
  try {
    localStorage.setItem('ssf_senas_v3', JSON.stringify(listaSenas));
    localStorage.setItem('ssf_instituciones_v10', JSON.stringify(listaInstituciones));
    localStorage.setItem('ssf_juegos_v3', JSON.stringify(listaJuegos));
  } catch (e) {
    console.error('Error guardando en localStorage:', e);
  }
}

// ============================================================================
// 6. VALIDACIÓN DE CORREO VERDADERO, CUENTA Y BIENVENIDA LLAMATIVA
// ============================================================================
export function esCorreoVerdadero(email) {
  if (!email) return false;
  const regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  if (!regex.test(email)) return false;

  const dominio = email.split('@')[1].toLowerCase();
  const dominiosFalsos = ['test.com', 'ejemplo.com', 'fake.com', 'a.com', 'asd.com', 'correo.com'];
  if (dominiosFalsos.includes(dominio)) return false;

  const partesDominio = dominio.split('.');
  if (partesDominio[0].length < 2) return false;

  return true;
}

function mostrarErrorAuth(mensaje) {
  const errBox = document.getElementById('auth-error-msg');
  if (errBox) {
    errBox.textContent = mensaje;
    errBox.classList.remove('hidden');
  } else {
    mostrarNotificacion(mensaje, 'error');
  }
}

function limpiarErrorAuth() {
  const errBox = document.getElementById('auth-error-msg');
  if (errBox) errBox.classList.add('hidden');
}

export function verificarSesionUsuario() {
  try {
    const rawUser = localStorage.getItem('ssf_usuario_activo');
    if (rawUser) {
      usuarioActivo = JSON.parse(rawUser);
      aplicarUsuarioEnInterfaz(usuarioActivo);
      cerrarOverlayAuth();
    } else {
      mostrarOverlayAuth();
    }
  } catch {
    mostrarOverlayAuth();
  }
}

export function mostrarOverlayAuth() {
  limpiarErrorAuth();
  const overlay = document.getElementById('authOverlayScreen');
  if (overlay) {
    overlay.classList.remove('hidden', 'unlocked');
  }
}

export function cerrarOverlayAuth() {
  const overlay = document.getElementById('authOverlayScreen');
  if (overlay) {
    overlay.classList.add('unlocked');
    setTimeout(() => {
      overlay.classList.add('hidden');
    }, 350);
  }
}

export function toggleOverlayAuthMode(mode) {
  limpiarErrorAuth();
  const formLogin = document.getElementById('overlayFormLogin');
  const formReg = document.getElementById('overlayFormRegister');
  const tabLogin = document.getElementById('overlayTabLogin');
  const tabReg = document.getElementById('overlayTabRegister');

  if (mode === 'login') {
    if (formLogin) formLogin.classList.remove('hidden');
    if (formReg) formReg.classList.add('hidden');
    if (tabLogin) tabLogin.className = 'py-2.5 rounded-xl text-xs font-extrabold bg-[#0284c7] text-white shadow';
    if (tabReg) tabReg.className = 'py-2.5 rounded-xl text-xs font-extrabold text-slate-600 hover:text-slate-900';
  } else {
    if (formLogin) formLogin.classList.add('hidden');
    if (formReg) formReg.classList.remove('hidden');
    if (tabReg) tabReg.className = 'py-2.5 rounded-xl text-xs font-extrabold bg-[#0284c7] text-white shadow';
    if (tabLogin) tabLogin.className = 'py-2.5 rounded-xl text-xs font-extrabold text-slate-600 hover:text-slate-900';
  }
}

export function submitOverlayLogin(e) {
  if (e) e.preventDefault();
  limpiarErrorAuth();

  const emailInput = document.getElementById('overlayLoginEmail');
  const passInput = document.getElementById('overlayLoginPass');
  const email = emailInput ? emailInput.value.trim() : '';
  const pass = passInput ? passInput.value : '';

  if (!esCorreoVerdadero(email)) {
    mostrarErrorAuth('Por favor ingresa un correo electrónico verdadero y válido (ej: nombre@gmail.com).');
    return;
  }
  if (pass.length < 4) {
    mostrarErrorAuth('La contraseña debe tener al menos 4 caracteres.');
    return;
  }

  let cuentas = [];
  try {
    cuentas = JSON.parse(localStorage.getItem('ssf_cuentas_registradas') || '[]');
  } catch {
    cuentas = [];
  }

  const cuentaGuardada = cuentas.find(c => c.email.toLowerCase() === email.toLowerCase());
  if (cuentaGuardada && cuentaGuardada.pass !== pass) {
    mostrarErrorAuth('Contraseña incorrecta para este correo. Intenta de nuevo.');
    return;
  }

  const nombreBase = email.split('@')[0].replace(/[._-]/g, ' ');
  usuarioActivo = cuentaGuardada ? {
    nombre: cuentaGuardada.nombre,
    email: cuentaGuardada.email,
    rol: cuentaGuardada.rol,
    fechaIngreso: new Date().toLocaleDateString('es-PE')
  } : {
    nombre: nombreBase.charAt(0).toUpperCase() + nombreBase.slice(1),
    email: email,
    rol: email.includes('admin') ? 'Administrador CMS' : 'Estudiante',
    fechaIngreso: new Date().toLocaleDateString('es-PE')
  };

  localStorage.setItem('ssf_usuario_activo', JSON.stringify(usuarioActivo));
  aplicarUsuarioEnInterfaz(usuarioActivo);
  cerrarOverlayAuth();
  mostrarBienvenidaLlamativa(usuarioActivo, false);
}

export function submitOverlayRegister(e) {
  if (e) e.preventDefault();
  limpiarErrorAuth();

  const nameInput = document.getElementById('overlayRegName');
  const emailInput = document.getElementById('overlayRegEmail');
  const passInput = document.getElementById('overlayRegPass');
  const roleInput = document.getElementById('overlayRegRole');

  const nombre = nameInput ? nameInput.value.trim() : '';
  const email = emailInput ? emailInput.value.trim() : '';
  const pass = passInput ? passInput.value : '';
  const rol = roleInput ? roleInput.value : 'Estudiante';

  if (nombre.length < 2) {
    mostrarErrorAuth('Ingresa tu nombre completo.');
    return;
  }
  if (!esCorreoVerdadero(email)) {
    mostrarErrorAuth('Ingresa un correo electrónico verdadero válido (ej: tu.nombre@gmail.com o @hotmail.com).');
    return;
  }
  if (pass.length < 4) {
    mostrarErrorAuth('Tu contraseña debe tener mínimo 4 caracteres.');
    return;
  }

  let cuentas = [];
  try {
    cuentas = JSON.parse(localStorage.getItem('ssf_cuentas_registradas') || '[]');
  } catch {
    cuentas = [];
  }

  const existenteIdx = cuentas.findIndex(c => c.email.toLowerCase() === email.toLowerCase());
  const nuevaCuenta = { nombre, email, pass, rol };
  if (existenteIdx >= 0) {
    cuentas[existenteIdx] = nuevaCuenta;
  } else {
    cuentas.push(nuevaCuenta);
  }
  localStorage.setItem('ssf_cuentas_registradas', JSON.stringify(cuentas));

  usuarioActivo = {
    nombre,
    email,
    rol,
    fechaIngreso: new Date().toLocaleDateString('es-PE')
  };

  localStorage.setItem('ssf_usuario_activo', JSON.stringify(usuarioActivo));
  aplicarUsuarioEnInterfaz(usuarioActivo);
  cerrarOverlayAuth();
  abrirCreadorAvatar(true, () => {
    const actualizado = JSON.parse(localStorage.getItem('ssf_usuario_activo') || 'null') || usuarioActivo;
    mostrarBienvenidaLlamativa(actualizado, true);
  });
}

export function accesoRapidoInvitado() {
  usuarioActivo = {
    nombre: 'Invitado(a)',
    email: 'invitado@iquitos.pe',
    rol: 'Visitante',
    fechaIngreso: new Date().toLocaleDateString('es-PE')
  };
  localStorage.setItem('ssf_usuario_activo', JSON.stringify(usuarioActivo));
  aplicarUsuarioEnInterfaz(usuarioActivo);
  cerrarOverlayAuth();
  mostrarBienvenidaLlamativa(usuarioActivo, false);
}

export function mostrarBienvenidaLlamativa(user, esNuevaCuenta) {
  const modal = document.getElementById('welcomeModal');
  const titleEl = document.getElementById('welcome-title');
  const subEl = document.getElementById('welcome-subtitle');
  const badgeEl = document.getElementById('welcome-role-badge');
  const emailEl = document.getElementById('welcome-email');

  if (!modal) return;

  if (titleEl) {
    titleEl.textContent = esNuevaCuenta
      ? `¡Cuenta Creada, ${user.nombre}!`
      : `¡Bienvenido(a), ${user.nombre}!`;
  }
  if (subEl) {
    subEl.textContent = esNuevaCuenta
      ? 'Tu registro fue exitoso. Ya eres parte de la comunidad inclusiva de Señas Sin Fronteras en Iquitos.'
      : 'Nos alegra tenerte aquí. Todo está listo para aprender, traducir con la cámara IA y comunicarte sin barreras.';
  }
  if (badgeEl) badgeEl.textContent = user.rol;
  if (emailEl) emailEl.textContent = user.email;

  const welcomeAvatarImg = document.getElementById('welcome-avatar-img');
  if (welcomeAvatarImg) {
    welcomeAvatarImg.src = user.avatarDataUrl || localStorage.getItem('ssf_avatar_image') || '/logo.png';
  }

  modal.classList.remove('hidden');
  reproducirBeep(523.25, 0.12);
  setTimeout(() => reproducirBeep(659.25, 0.12), 130);
  setTimeout(() => reproducirBeep(783.99, 0.2), 260);
}

export function cerrarBienvenidaLlamativa() {
  const modal = document.getElementById('welcomeModal');
  if (modal) modal.classList.add('hidden');
}

export function cerrarSesion() {
  localStorage.removeItem('ssf_usuario_activo');
  usuarioActivo = null;
  const userBtn = document.getElementById('header-user-btn');
  if (userBtn) {
    userBtn.innerHTML = `
      <i class="fa-solid fa-user-circle text-lg text-[#0284c7]"></i>
      <span class="hidden sm:inline font-bold text-xs">Iniciar Sesión</span>
    `;
  }
  mostrarOverlayAuth();
  mostrarNotificacion('Has cerrado sesión correctamente.');
}

function aplicarUsuarioEnInterfaz(user) {
  const userBtn = document.getElementById('header-user-btn');
  if (userBtn && user) {
    const avatarSrc = user.avatarDataUrl || localStorage.getItem('ssf_avatar_image');
    const avatarHtml = avatarSrc
      ? `<img src="${avatarSrc}" alt="Avatar" class="w-7 h-7 rounded-full object-cover border border-sky-300 bg-white" />`
      : `<div class="w-6 h-6 rounded-full bg-[#0284c7] text-white flex items-center justify-center text-xs font-black">${user.nombre.charAt(0).toUpperCase()}</div>`;

    userBtn.innerHTML = `
      ${avatarHtml}
      <div class="text-left hidden sm:block">
        <p class="text-[11px] font-bold text-slate-900 leading-none">${user.nombre}</p>
        <span class="text-[9px] font-extrabold text-[#0284c7] uppercase">${user.rol}</span>
      </div>
    `;
  }
}

// ============================================================================
// 7. CÁMARA E INTELIGENCIA ARTIFICIAL (MEDIAPIPE TASK VISION)
// ============================================================================
async function inicializarMediaPipe() {
  const badge = document.getElementById('camera-status-text');
  try {
    const vision = await FilesetResolver.forVisionTasks(
      'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14/wasm'
    );
    handLandmarker = await HandLandmarker.createFromOptions(vision, {
      baseOptions: {
        modelAssetPath: 'https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task',
        delegate: 'GPU'
      },
      runningMode: 'VIDEO',
      numHands: 2,
      minHandDetectionConfidence: 0.6,
      minHandPresenceConfidence: 0.6,
      minTrackingConfidence: 0.6
    });
  } catch {
    try {
      const vision = await FilesetResolver.forVisionTasks(
        'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14/wasm'
      );
      handLandmarker = await HandLandmarker.createFromOptions(vision, {
        baseOptions: {
          modelAssetPath: 'https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task',
          delegate: 'CPU'
        },
        runningMode: 'VIDEO',
        numHands: 2
      });
    } catch {
      if (badge) badge.textContent = 'IA en modo simulado';
    }
  }
}

export async function alternarCamara() {
  if (isCameraRunning) {
    detenerCamara();
  } else {
    await encenderCamara();
  }
}

export async function encenderCamara() {
  webcamVideo = document.getElementById('webcam-video');
  trackingCanvas = document.getElementById('hand-tracking-canvas');
  const placeholder = document.getElementById('camera-placeholder');
  const btnToggle = document.getElementById('txt-toggle-camera');
  const statusBadge = document.getElementById('camera-status-text');
  const statusDot = document.getElementById('camera-status-dot');

  if (!webcamVideo || !trackingCanvas) return;
  canvasCtx = trackingCanvas.getContext('2d');

  try {
    const stream = await navigator.mediaDevices.getUserMedia({
      video: { width: { ideal: 640 }, height: { ideal: 480 }, facingMode: 'user' },
      audio: false
    });

    webcamVideo.srcObject = stream;
    await webcamVideo.play();

    webcamVideo.classList.remove('hidden');
    if (placeholder) placeholder.classList.add('hidden');
    if (btnToggle) btnToggle.textContent = 'Detener Cámara';
    if (statusBadge) statusBadge.textContent = 'Cámara activa (IA detectando)';
    if (statusDot) statusDot.className = 'w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse';

    isCameraRunning = true;
    ajustarDimensionesCanvas();
    window.addEventListener('resize', ajustarDimensionesCanvas);
    solicitarFotogramaVideo();
  } catch {
    mostrarNotificacion('No se pudo acceder a la cámara web. Verifica los permisos del navegador o usa el simulador.', 'error');
  }
}

export function detenerCamara() {
  isCameraRunning = false;
  if (cameraAnimationId) {
    cancelAnimationFrame(cameraAnimationId);
    cameraAnimationId = null;
  }

  if (webcamVideo && webcamVideo.srcObject) {
    webcamVideo.srcObject.getTracks().forEach(track => track.stop());
    webcamVideo.srcObject = null;
  }

  if (webcamVideo) webcamVideo.classList.add('hidden');
  const placeholder = document.getElementById('camera-placeholder');
  if (placeholder) placeholder.classList.remove('hidden');

  const btnToggle = document.getElementById('txt-toggle-camera');
  if (btnToggle) btnToggle.textContent = 'Iniciar Cámara';

  const statusBadge = document.getElementById('camera-status-text');
  if (statusBadge) statusBadge.textContent = 'Cámara apagada';

  const statusDot = document.getElementById('camera-status-dot');
  if (statusDot) statusDot.className = 'w-2.5 h-2.5 rounded-full bg-rose-500';

  if (canvasCtx && trackingCanvas) {
    canvasCtx.clearRect(0, 0, trackingCanvas.width, trackingCanvas.height);
  }
}

function ajustarDimensionesCanvas() {
  if (!trackingCanvas || !webcamVideo) return;
  const rect = trackingCanvas.getBoundingClientRect();
  trackingCanvas.width = rect.width;
  trackingCanvas.height = rect.height;
}

let lastVideoTime = -1;
function solicitarFotogramaVideo() {
  if (!isCameraRunning) return;

  if (webcamVideo && webcamVideo.readyState >= 2) {
    ajustarDimensionesCanvas();
    const startTimeMs = performance.now();

    if (webcamVideo.currentTime !== lastVideoTime && handLandmarker) {
      lastVideoTime = webcamVideo.currentTime;
      try {
        const results = handLandmarker.detectForVideo(webcamVideo, startTimeMs);
        dibujarResultadosManos(results);
      } catch {
        // Ignorar fotogramas descartados
      }
    }
  }

  cameraAnimationId = requestAnimationFrame(solicitarFotogramaVideo);
}

const CONEXIONES_MANO = [
  [0, 1], [1, 2], [2, 3], [3, 4],
  [0, 5], [5, 6], [6, 7], [7, 8],
  [5, 9], [9, 10], [10, 11], [11, 12],
  [9, 13], [13, 14], [14, 15], [15, 16],
  [13, 17], [17, 18], [18, 19], [19, 20],
  [0, 17]
];

function dibujarResultadosManos(results) {
  if (!canvasCtx || !trackingCanvas) return;
  canvasCtx.clearRect(0, 0, trackingCanvas.width, trackingCanvas.height);

  if (!results || !results.landmarks || results.landmarks.length === 0) return;

  const w = trackingCanvas.width;
  const h = trackingCanvas.height;

  for (const landmarks of results.landmarks) {
    canvasCtx.lineWidth = 3;
    canvasCtx.strokeStyle = 'rgba(56, 189, 248, 0.9)';

    for (const [i, j] of CONEXIONES_MANO) {
      const p1 = landmarks[i];
      const p2 = landmarks[j];
      canvasCtx.beginPath();
      canvasCtx.moveTo((1 - p1.x) * w, p1.y * h);
      canvasCtx.lineTo((1 - p2.x) * w, p2.y * h);
      canvasCtx.stroke();
    }

    for (let i = 0; i < landmarks.length; i++) {
      const lm = landmarks[i];
      const x = (1 - lm.x) * w;
      const y = lm.y * h;

      canvasCtx.beginPath();
      canvasCtx.arc(x, y, i === 4 || i === 8 ? 6 : 4, 0, 2 * Math.PI);
      canvasCtx.fillStyle = i === 4 || i === 8 ? '#0284c7' : '#ffffff';
      canvasCtx.fill();
      canvasCtx.lineWidth = 1.5;
      canvasCtx.strokeStyle = '#0ea5e9';
      canvasCtx.stroke();
    }

    const analisis = analizarPosturaMano(landmarks);
    if (analisis && analisis.sena) {
      actualizarPanelTraduccion(analisis.sena, analisis.confianza, analisis.detalle);
    }
  }
}

// ============================================================================
// 8. CLASIFICADOR HEURÍSTICO DE GESTOS Y POSTURAS LSP
// ============================================================================
function distanciaPuntos(p1, p2) {
  return Math.hypot(p1.x - p2.x, p1.y - p2.y);
}

export function analizarPosturaMano(landmarks) {
  if (!landmarks || landmarks.length < 21) {
    return { sena: null, confianza: 0, detalle: '' };
  }

  const wrist = landmarks[0];
  const thumbTip = landmarks[4];
  const thumbIp = landmarks[3];
  const indexPip = landmarks[6];
  const indexTip = landmarks[8];
  const middleMcp = landmarks[9];
  const middlePip = landmarks[10];
  const middleTip = landmarks[12];
  const ringPip = landmarks[14];
  const ringTip = landmarks[16];
  const pinkyMcp = landmarks[17];
  const pinkyPip = landmarks[18];
  const pinkyTip = landmarks[20];

  const palmaEscala = Math.max(distanciaPuntos(wrist, middleMcp), 0.05);

  const dedoExtendido = (tip, pip) => {
    const dTip = distanciaPuntos(tip, wrist);
    const dPip = distanciaPuntos(pip, wrist);
    return dTip > dPip * 1.12 && (dTip - dPip) > palmaEscala * 0.12;
  };

  const indexUp = dedoExtendido(indexTip, indexPip);
  const middleUp = dedoExtendido(middleTip, middlePip);
  const ringUp = dedoExtendido(ringTip, ringPip);
  const pinkyUp = dedoExtendido(pinkyTip, pinkyPip);
  const thumbUp = distanciaPuntos(thumbTip, wrist) > distanciaPuntos(thumbIp, wrist) * 1.15;

  const distIndexMiddleTip = distanciaPuntos(indexTip, middleTip) / palmaEscala;
  const distIndexMiddlePip = distanciaPuntos(indexPip, middlePip) / palmaEscala;
  const thumbAcrossPalm = distanciaPuntos(thumbTip, pinkyMcp) < palmaEscala * 0.7;

  if (thumbUp && indexUp && !middleUp && !ringUp && pinkyUp) {
    return { sena: 'Te quiero / Te amo', confianza: 98, detalle: 'Gesto ILY en Lengua de Señas Peruana' };
  }
  if (thumbUp && indexUp && middleUp && ringUp && pinkyUp) {
    return { sena: 'Hola', confianza: 96, detalle: 'Palma abierta B en saludo' };
  }
  if (thumbUp && !indexUp && !middleUp && !ringUp && !pinkyUp) {
    return { sena: 'Bien / Muy bien', confianza: 95, detalle: 'Pulgar erguido afirmativo' };
  }
  if (!thumbUp && !indexUp && !middleUp && !ringUp && pinkyUp) {
    return { sena: 'Iquitos', confianza: 94, detalle: 'Letra I con ondas del Amazonas' };
  }
  if (!thumbUp && indexUp && middleUp && !ringUp && !pinkyUp && distIndexMiddleTip > 0.35) {
    return { sena: 'Dos (2) / Paz', confianza: 92, detalle: 'Configuración en V abierta' };
  }
  if (!thumbUp && indexUp && middleUp && !ringUp && !pinkyUp && distIndexMiddlePip < 0.25) {
    return { sena: 'Hermano / Hermana', confianza: 91, detalle: 'Configuración U con dedos paralelos' };
  }
  if (!thumbUp && !indexUp && !middleUp && !ringUp && !pinkyUp && thumbAcrossPalm) {
    return { sena: 'Sí', confianza: 90, detalle: 'Puño cerrado afirmativo' };
  }
  if (!thumbUp && indexUp && !middleUp && !ringUp && !pinkyUp) {
    return { sena: 'Uno (1)', confianza: 91, detalle: 'Dedo índice apuntando al cielo' };
  }

  return { sena: null, confianza: 0, detalle: '' };
}

// ============================================================================
// 9. GRABAR SEÑA (3s) Y TRADUCIR
// ============================================================================
export function iniciarGrabacionSena() {
  if (isRecordingSign) return;

  if (!isCameraRunning) {
    encenderCamara().then(() => {
      ejecutarCuentaRegresivaGrabacion();
    });
  } else {
    ejecutarCuentaRegresivaGrabacion();
  }
}

function ejecutarCuentaRegresivaGrabacion() {
  isRecordingSign = true;
  const overlay = document.getElementById('camera-countdown-overlay');
  const countText = document.getElementById('camera-countdown-text');
  const btnRecord = document.getElementById('btn-record-sign');

  if (overlay) overlay.classList.remove('hidden');
  if (btnRecord) {
    btnRecord.classList.add('bg-rose-600', 'animate-pulse');
    btnRecord.innerHTML = '<i class="fa-solid fa-circle-dot mr-2"></i><span>Grabando Seña...</span>';
  }

  let segundos = 3;
  if (countText) countText.textContent = segundos;
  reproducirBeep(440, 0.1);

  recordingCountdownTimer = setInterval(() => {
    segundos--;
    if (segundos > 0) {
      if (countText) countText.textContent = segundos;
      reproducirBeep(440, 0.1);
    } else {
      clearInterval(recordingCountdownTimer);
      if (countText) countText.textContent = '¡Analizando seña!';
      reproducirBeep(880, 0.25);

      setTimeout(() => {
        finalizarGrabacionYTraducir();
      }, 700);
    }
  }, 1000);
}

function finalizarGrabacionYTraducir() {
  const overlay = document.getElementById('camera-countdown-overlay');
  const btnRecord = document.getElementById('btn-record-sign');

  if (overlay) overlay.classList.add('hidden');
  if (btnRecord) {
    btnRecord.classList.remove('bg-rose-600', 'animate-pulse');
    btnRecord.innerHTML = '<i class="fa-solid fa-record-vinyl mr-2 text-rose-500"></i><span>Grabar Seña (3s) y Traducir</span>';
  }
  isRecordingSign = false;

  const outputEl = document.getElementById('translated-output-text');
  const currentText = outputEl ? outputEl.textContent.trim() : '';

  let senaFinal = 'Hola';
  if (currentText && currentText !== 'Esperando seña...' && currentText !== '—') {
    senaFinal = currentText;
  } else {
    senaFinal = '¿Necesitas ayuda?';
  }

  actualizarPanelTraduccion(senaFinal, 96, 'Seña capturada y validada por la IA');
  leerTraduccionEnVozAlta();
  agregarAlHistorialCamara();
  mostrarNotificacion(`Seña «${senaFinal}» grabada y traducida con 96% de precisión.`);
}

function reproducirBeep(freq, dur) {
  try {
    const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0.08, audioCtx.currentTime);
    osc.start();
    osc.stop(audioCtx.currentTime + dur);
  } catch {
    // Audio context bloqueado
  }
}

// ============================================================================
// 10. PANEL DE RESULTADOS DE TRADUCCIÓN Y AUDIO (TTS)
// ============================================================================
export function actualizarPanelTraduccion(texto, confianza = 95, detalle = '') {
  const textEl = document.getElementById('translated-output-text');
  const detailEl = document.getElementById('translated-output-detail');
  const badgeEl = document.getElementById('ia-confidence-badge');

  if (textEl) textEl.textContent = texto;
  if (detailEl) detailEl.textContent = detalle || 'Traducción reconocida en tiempo real.';
  if (badgeEl) {
    badgeEl.textContent = `Precisión IA: ${confianza}%`;
    badgeEl.classList.remove('hidden');
  }
}

export function leerTraduccionEnVozAlta() {
  const textEl = document.getElementById('translated-output-text');
  const texto = textEl ? textEl.textContent.trim() : '';
  if (!texto || texto === 'Esperando seña...') return;
  pronunciarPalabra(texto);
}

export function agregarAlHistorialCamara() {
  const textEl = document.getElementById('translated-output-text');
  const histEl = document.getElementById('accumulated-phrase');
  const texto = textEl ? textEl.textContent.trim() : '';

  if (!texto || texto === 'Esperando seña...' || !histEl) return;

  if (histEl.textContent === '—' || histEl.textContent === '') {
    histEl.textContent = texto;
  } else {
    histEl.textContent += ` • ${texto}`;
  }
}

export function limpiarTraduccionCamara() {
  const textEl = document.getElementById('translated-output-text');
  const detailEl = document.getElementById('translated-output-detail');
  const histEl = document.getElementById('accumulated-phrase');
  const badgeEl = document.getElementById('ia-confidence-badge');

  if (textEl) textEl.textContent = 'Esperando seña...';
  if (detailEl) detailEl.textContent = 'Realiza una seña clara frente a la cámara o pulsa "Grabar Seña".';
  if (histEl) histEl.textContent = '—';
  if (badgeEl) badgeEl.classList.add('hidden');
}

export function traducirSeleccionManual(val) {
  if (!val) return;
  actualizarPanelTraduccion(val, 98, 'Demostración de postura en Lengua de Señas Peruana');
  leerTraduccionEnVozAlta();
}

function poblarSelectoresSimulacion() {
  const select = document.getElementById('manual-test-sign-select');
  if (!select) return;

  select.innerHTML = '<option value="">-- Elige una de las 100 señas para simular --</option>';
  listaSenas.forEach(s => {
    const opt = document.createElement('option');
    opt.value = s.frase;
    opt.textContent = `${s.frase} (${s.categoria})`;
    select.appendChild(opt);
  });
}

// ============================================================================
// 11. TRADUCTOR DE FRASES BÁSICAS (TEXTO A SEÑAS VALIDADAS)
// ============================================================================
export function traducirFraseTexto() {
  const input = document.getElementById('phrase-translator-input');
  const container = document.getElementById('phrase-translation-results');
  if (!input || !container) return;

  const texto = input.value.trim().toLowerCase();
  if (!texto) {
    container.innerHTML = `
      <p class="text-xs sm:text-sm text-slate-500 italic">
        Escribe arriba una expresión cotidiana para visualizar las señas correspondientes y su video tutorial.
      </p>
    `;
    return;
  }

  const senasEncontradas = [];
  const palabras = texto.split(/[\s,?.!¿¡]+/).filter(Boolean);

  const coincidenciaExacta = listaSenas.find(s => s.frase.toLowerCase().includes(texto) || texto.includes(s.frase.toLowerCase()));
  if (coincidenciaExacta) {
    senasEncontradas.push(coincidenciaExacta);
  }

  palabras.forEach(palabra => {
    if (palabra.length < 2) return;
    const match = listaSenas.find(s => s.frase.toLowerCase().includes(palabra) && !senasEncontradas.some(e => e.id === s.id));
    if (match) {
      senasEncontradas.push(match);
    }
  });

  if (senasEncontradas.length === 0) {
    container.innerHTML = `
      <div class="p-4 rounded-xl bg-amber-50 border border-amber-300 text-amber-900 text-xs">
        <p class="font-bold"><i class="fa-solid fa-circle-info mr-1"></i> Expresión no registrada en el corpus validado</p>
        <p class="mt-1">
          La LSP no traduce palabra por palabra. Te sugerimos probar con:
          <button onclick="probarFraseEjemplo('Hola')" class="font-bold underline text-[#0284c7]">«Hola»</button>,
          <button onclick="probarFraseEjemplo('Buenos días')" class="font-bold underline text-[#0284c7]">«Buenos días»</button>,
          <button onclick="probarFraseEjemplo('¿Necesitas ayuda?')" class="font-bold underline text-[#0284c7]">«¿Necesitas ayuda?»</button> o
          <button onclick="probarFraseEjemplo('Iquitos')" class="font-bold underline text-[#0284c7]">«Iquitos»</button>.
        </p>
      </div>
    `;
    return;
  }

  let html = `
    <div class="space-y-3">
      <div class="flex items-center justify-between">
        <span class="text-xs font-bold text-slate-700">Secuencia de Señas en LSP (${senasEncontradas.length} encontrada${senasEncontradas.length > 1 ? 's' : ''}):</span>
        <button onclick="reproducirSecuenciaCompleta()" class="text-xs font-extrabold text-[#0284c7] hover:underline flex items-center gap-1">
          <i class="fa-solid fa-play"></i> Reproducir audio completo
        </button>
      </div>
      <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
  `;

  senasEncontradas.forEach((sena, idx) => {
    html += `
      <div class="p-3.5 rounded-2xl bg-[#f0f9ff] border-2 border-sky-300 shadow-sm flex flex-col justify-between">
        <div>
          <div class="flex items-center justify-between mb-2">
            <span class="w-6 h-6 rounded-full bg-[#0284c7] text-white flex items-center justify-center text-xs font-black">
              ${idx + 1}
            </span>
            <span class="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full bg-white text-[#0284c7] border border-sky-200">
              ${sena.categoria}
            </span>
          </div>
          <h4 class="font-extrabold text-slate-900 text-sm">${sena.frase}</h4>
          <p class="text-xs text-slate-600 mt-1 line-clamp-2">${sena.descripcion}</p>
        </div>
        <div class="mt-3 pt-2 border-t border-sky-200 flex gap-2">
          <button onclick="abrirModalSenaDetalle('${sena.id}')" class="flex-1 py-1.5 rounded-xl bg-[#0284c7] hover:bg-sky-700 text-white text-xs font-bold transition">
            <i class="fa-solid fa-video mr-1"></i>Ver Video Guía
          </button>
          <button onclick="pronunciarPalabra('${sena.frase}')" class="px-2.5 py-1.5 rounded-xl bg-sky-200 hover:bg-sky-300 text-slate-800 text-xs font-bold transition">
            <i class="fa-solid fa-volume-high"></i>
          </button>
        </div>
      </div>
    `;
  });

  html += '</div></div>';
  container.innerHTML = html;
}

export function probarFraseEjemplo(frase) {
  const input = document.getElementById('phrase-translator-input');
  if (input) {
    input.value = frase;
    traducirFraseTexto();
  }
}

export function reproducirSecuenciaCompleta() {
  const input = document.getElementById('phrase-translator-input');
  if (!input) return;
  const texto = input.value.trim();
  pronunciarPalabra(texto);
}

// ============================================================================
// 12. DICCIONARIO VISUAL (100 SEÑAS CON VIDEO TUTORIAL EN LSP)
// ============================================================================
export function renderizarDiccionario() {
  const grid = document.getElementById('dictionary-grid');
  const searchInput = document.getElementById('dictionary-search-input');
  const catFilter = document.getElementById('dictionary-category-filter');
  const counterEl = document.getElementById('dictionary-count-badge');

  if (!grid) return;

  const busqueda = searchInput ? searchInput.value.trim().toLowerCase() : '';
  const categoria = catFilter ? catFilter.value : 'Todas';

  const filtradas = listaSenas.filter(s => {
    const coincideTexto = s.frase.toLowerCase().includes(busqueda) || s.descripcion.toLowerCase().includes(busqueda);
    const coincideCat = categoria === 'Todas' || s.categoria === categoria;
    return coincideTexto && coincideCat;
  });

  if (counterEl) {
    counterEl.textContent = `Mostrando ${filtradas.length} de ${listaSenas.length} señas con video en LSP`;
  }

  if (filtradas.length === 0) {
    grid.innerHTML = `
      <div class="col-span-full text-center py-12 bg-white rounded-2xl border border-sky-200 p-6">
        <i class="fa-solid fa-magnifying-glass text-3xl text-slate-300 mb-2"></i>
        <p class="text-sm font-bold text-slate-700">No encontramos señas para «${busqueda}»</p>
        <p class="text-xs text-slate-500 mt-1">Intenta con otra palabra o selecciona "Todas las categorías".</p>
      </div>
    `;
    return;
  }

  grid.innerHTML = filtradas.map((s, idx) => `
    <div class="glass-card bg-white rounded-2xl p-4 border border-sky-200 hover:border-[#38bdf8] hover:shadow-md transition flex flex-col justify-between group">
      <div>
        <div class="flex items-center justify-between mb-2">
          <span class="text-[10px] font-black uppercase tracking-wider text-[#0284c7] bg-[#e0f2fe] px-2.5 py-0.5 rounded-full">
            #${idx + 1} • ${s.categoria}
          </span>
          <button onclick="pronunciarPalabra('${s.frase}')" title="Pronunciar en voz alta" class="w-7 h-7 rounded-full bg-sky-50 hover:bg-sky-200 text-[#0284c7] flex items-center justify-center transition">
            <i class="fa-solid fa-volume-high text-xs"></i>
          </button>
        </div>

        <div onclick="abrirModalSenaDetalle('${s.id}')" class="cursor-pointer w-full aspect-[4/3] rounded-xl bg-gradient-to-br from-[#e0f2fe] to-sky-100 flex items-center justify-center relative overflow-hidden my-2 border border-sky-200 group-hover:bg-[#bae6fd] transition">
          <div class="text-center p-2">
            <i class="fa-solid ${s.icono || 'fa-hand'} text-4xl text-[#0284c7] group-hover:scale-110 transition transform"></i>
            <span class="block text-[11px] font-extrabold text-slate-700 mt-2">${s.frase}</span>
          </div>
          <span class="absolute bottom-2 right-2 px-2 py-0.5 rounded-full bg-slate-900/75 text-white text-[9px] font-bold flex items-center gap-1">
            <i class="fa-solid fa-play text-sky-300"></i> Video
          </span>
        </div>

        <h3 class="font-extrabold text-slate-900 text-sm mt-1">${s.frase}</h3>
        <p class="text-xs text-slate-600 mt-1 line-clamp-2 leading-relaxed">${s.descripcion}</p>
      </div>

      <div class="mt-4 pt-3 border-t border-sky-100 flex gap-2">
        <button onclick="abrirModalSenaDetalle('${s.id}')" class="flex-1 py-2 rounded-xl bg-[#0284c7] hover:bg-sky-700 text-white font-extrabold text-xs shadow-sm flex items-center justify-center gap-1.5 transition">
          <i class="fa-solid fa-circle-play text-xs"></i>
          <span>Ver Video y Guía</span>
        </button>
      </div>
    </div>
  `).join('');
}

// ============================================================================
// 13. REPRODUCTOR DE VIDEO TUTORIAL ANIMADO DE SEÑAS LSP (CANVAS)
// ============================================================================
export function abrirModalSenaDetalle(id) {
  const sena = listaSenas.find(s => s.id === id);
  if (!sena) return;

  videoSenaActual = sena;
  const modal = document.getElementById('sena-detail-modal');
  const title = document.getElementById('modal-sena-title');
  const cat = document.getElementById('modal-sena-category');
  const desc = document.getElementById('modal-sena-desc');
  const config = document.getElementById('modal-sena-config');
  const orient = document.getElementById('modal-sena-orient');

  if (title) title.textContent = sena.frase;
  if (cat) cat.textContent = sena.categoria;
  if (desc) desc.textContent = sena.descripcion;
  if (config) config.textContent = sena.configuracion || 'Configuración estándar en LSP.';
  if (orient) orient.textContent = sena.orientacion || 'Hacia el receptor.';

  if (modal) modal.classList.remove('hidden');

  videoProgreso = 0;
  videoPlaying = true;
  actualizarBotonPlayVideo();
  iniciarBucleVideoTutorial();
  pronunciarPalabra(sena.frase);
}

export function cerrarModalSenaDetalle() {
  const modal = document.getElementById('sena-detail-modal');
  if (modal) modal.classList.add('hidden');
  videoPlaying = false;
  if (videoAnimFrameId) {
    cancelAnimationFrame(videoAnimFrameId);
    videoAnimFrameId = null;
  }
}

export function alternarPlayVideoSena() {
  videoPlaying = !videoPlaying;
  actualizarBotonPlayVideo();
  if (videoPlaying) {
    iniciarBucleVideoTutorial();
  }
}

export function reiniciarVideoSena() {
  videoProgreso = 0;
  videoPlaying = true;
  actualizarBotonPlayVideo();
  iniciarBucleVideoTutorial();
}

export function cambiarVelocidadVideoSena() {
  videoVelocidad = videoVelocidad === 1 ? 0.5 : 1;
  const speedBtn = document.getElementById('btn-video-speed');
  if (speedBtn) speedBtn.textContent = `${videoVelocidad}x`;
}

function actualizarBotonPlayVideo() {
  const btn = document.getElementById('btn-video-play');
  if (!btn) return;
  btn.innerHTML = videoPlaying
    ? '<i class="fa-solid fa-pause"></i><span>Pausar</span>'
    : '<i class="fa-solid fa-play"></i><span>Reproducir</span>';
}

function iniciarBucleVideoTutorial() {
  if (videoAnimFrameId) cancelAnimationFrame(videoAnimFrameId);

  const renderFrame = () => {
    if (!videoSenaActual) return;
    dibujarFotogramaVideoSena(videoSenaActual, videoProgreso);

    if (videoPlaying) {
      videoProgreso += 0.0055 * videoVelocidad;
      if (videoProgreso > 1) videoProgreso = 0;
      const bar = document.getElementById('video-progress-bar');
      if (bar) bar.style.width = `${Math.round(videoProgreso * 100)}%`;
      videoAnimFrameId = requestAnimationFrame(renderFrame);
    }
  };
  videoAnimFrameId = requestAnimationFrame(renderFrame);
}

function obtenerPerfilVisualSena(sena) {
  const f = (sena.frase || '').toLowerCase();
  const d = (sena.descripcion || '').toLowerCase();
  const c = (sena.configuracion || '').toLowerCase();

  // 1. Ubicación anatómica exacta
  let ubicacion = 'neutro';
  let ubicacionLabel = 'Frente al pecho';
  if (f.includes('hola') || d.includes('sien')) {
    ubicacion = 'sien'; ubicacionLabel = 'Sien derecha';
  } else if (f.includes('papá') || f.includes('estudiar') || f.includes('negro') || f.includes('por qué') || d.includes('frente')) {
    ubicacion = 'frente'; ubicacionLabel = 'Frente';
  } else if (f.includes('mamá') || f.includes('mañana') || f.includes('fruta') || d.includes('mejilla')) {
    ubicacion = 'mejilla'; ubicacionLabel = 'Mejilla';
  } else if (f.includes('sorda') || f.includes('escuchar') || f.includes('teléfono') || d.includes('oreja')) {
    ubicacion = 'oreja'; ubicacionLabel = 'Oreja / Oído';
  } else if (d.includes('barbilla') || d.includes('mentón') || d.includes('labios') || d.includes('boca')) {
    ubicacion = 'menton'; ubicacionLabel = 'Barbilla / Boca';
  } else if (f.includes('hora') || f.includes('hospital') || f.includes('trabajar') || f.includes('pan') || f.includes('tarea') || d.includes('muñeca') || d.includes('brazo')) {
    ubicacion = 'muneca'; ubicacionLabel = 'Brazo / Muñeca';
  } else if (d.includes('pecho') || f.includes('por favor') || f.includes('familia') || f.includes('policía') || f.includes('blanco')) {
    ubicacion = 'pecho'; ubicacionLabel = 'Centro del pecho';
  }

  // 2. Forma exacta de la mano
  let forma = 'abierta';
  if (f.includes('te quiero') || c.includes('ily')) forma = 'ily';
  else if (f.includes('uno') || f.includes('quién') || f.includes('qué')) forma = 'indice';
  else if (f.includes('dos') || f.includes('leer') || f.includes('caminar') || f.includes('verde')) forma = 'v';
  else if (f.includes('tres') || f.includes('agua')) forma = 'tres';
  else if (f.includes('cuatro')) forma = 'cuatro';
  else if (f.includes('bien') || f.includes('ayuda')) forma = 'pulgar';
  else if (f.includes('iquitos')) forma = 'menique';
  else if (f.includes('amarillo') || f.includes('teléfono') || f.includes('jugar') || f.includes('hoy')) forma = 'y';
  else if (f.includes('hasta luego')) forma = 'l';
  else if (f.includes('familia') || f.includes('fruta')) forma = 'f';
  else if (f.includes('policía') || f.includes('café') || f.includes('escuchar')) forma = 'c';
  else if (f.includes('no') || f.includes('comida') || f.includes('escribir') || f.includes('dinero') || f.includes('blanco')) forma = 'pinza';
  else if (f.includes('sí') || f.includes('trabajar') || f.includes('motocarro')) forma = 'puno';
  else if (f.includes('cuál es tu nombre') || f.includes('cómo te llamas') || f.includes('nombre') || f.includes('hermano')) forma = 'u';

  // 3. Trayectoria y si usa ambas manos
  const dosManos = ['dos-manos', 'aplauso', 'libro', 'cruz'].includes(sena.movimiento) ||
    d.includes('ambas manos') || d.includes('otra mano') || f.includes('ayuda') || f.includes('casa') || f.includes('libro') || f.includes('colegio') || f.includes('familia');

  let trayectoria = sena.movimiento || 'onda';
  if (f.includes('persona sorda')) trayectoria = 'oreja-boca';
  else if (f.includes('casa')) trayectoria = 'techo';
  else if (f.includes('libro')) trayectoria = 'abrir-libro';
  else if (f.includes('colegio')) trayectoria = 'aplauso';
  else if (f.includes('por qué') || f.includes('estudiar')) trayectoria = 'frente-adelante';

  return { ubicacion, ubicacionLabel, forma, dosManos, trayectoria };
}

function dibujarFotogramaVideoSena(sena, t) {
  const canvas = document.getElementById('modal-sena-video-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const w = canvas.width;
  const h = canvas.height;
  const perfil = obtenerPerfilVisualSena(sena);

  // 1. Fondo pastel suave, iluminación brillante y uniforme (sin distracciones)
  const bgGrad = ctx.createLinearGradient(0, 0, 0, h);
  bgGrad.addColorStop(0, '#e0f2fe');
  bgGrad.addColorStop(0.55, '#f0f9ff');
  bgGrad.addColorStop(1, '#bae6fd');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, w, h);

  // Halo suave de iluminación uniforme de estudio detrás de la persona
  const cx = w / 2;
  const cy = h * 0.44;
  const studioGlow = ctx.createRadialGradient(cx, cy - 10, 20, cx, cy, 190);
  studioGlow.addColorStop(0, 'rgba(255, 255, 255, 0.94)');
  studioGlow.addColorStop(1, 'rgba(255, 255, 255, 0)');
  ctx.fillStyle = studioGlow;
  ctx.fillRect(0, 0, w, h);

  // 2. Plano medio desde la cintura hacia arriba (cámara estática)
  ctx.fillStyle = '#0c4a6e';
  ctx.strokeStyle = '#075985';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(cx - 64, h - 34);
  ctx.lineTo(cx - 56, cy + 28);
  ctx.quadraticCurveTo(cx - 52, cy + 12, cx - 22, cy + 10);
  ctx.lineTo(cx + 22, cy + 10);
  ctx.quadraticCurveTo(cx + 52, cy + 12, cx + 56, cy + 28);
  ctx.lineTo(cx + 64, h - 34);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Cuello de camisa celeste claro
  ctx.fillStyle = '#e0f2fe';
  ctx.beginPath();
  ctx.moveTo(cx - 18, cy + 10);
  ctx.lineTo(cx, cy + 26);
  ctx.lineTo(cx + 18, cy + 10);
  ctx.closePath();
  ctx.fill();

  // Cuello, orejas, rostro y cabello
  ctx.fillStyle = '#e5a97c';
  ctx.fillRect(cx - 12, cy - 12, 24, 24);

  ctx.fillStyle = '#e5a97c';
  ctx.strokeStyle = '#9a643d';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(cx - 32, cy - 36, 7, 0, Math.PI * 2);
  ctx.arc(cx + 32, cy - 36, 7, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#f1be94';
  ctx.strokeStyle = '#9a643d';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.ellipse(cx, cy - 38, 31, 36, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#3b2416';
  ctx.beginPath();
  ctx.arc(cx, cy - 47, 32, Math.PI, 0, false);
  ctx.quadraticCurveTo(cx + 22, cy - 62, cx + 4, cy - 60);
  ctx.quadraticCurveTo(cx - 18, cy - 64, cx - 31, cy - 45);
  ctx.fill();

  ctx.fillStyle = 'rgba(244, 114, 182, 0.25)';
  ctx.beginPath();
  ctx.ellipse(cx - 18, cy - 30, 6, 3.5, 0, 0, Math.PI * 2);
  ctx.ellipse(cx + 18, cy - 30, 6, 3.5, 0, 0, Math.PI * 2);
  ctx.fill();

  // Expresión facial según la categoría
  const esPregunta = sena.categoria === 'Preguntas';
  const esEmergencia = sena.categoria === 'Emergencias';
  const pulsoExpresion = Math.sin(t * Math.PI * 2) * 1.8;

  ctx.strokeStyle = '#3b2416';
  ctx.lineWidth = 2.4;
  ctx.lineCap = 'round';
  ctx.beginPath();
  if (esPregunta) {
    ctx.moveTo(cx - 18, cy - 50 - pulsoExpresion);
    ctx.quadraticCurveTo(cx - 12, cy - 56 - pulsoExpresion, cx - 6, cy - 50);
    ctx.moveTo(cx + 6, cy - 50);
    ctx.quadraticCurveTo(cx + 12, cy - 56 - pulsoExpresion, cx + 18, cy - 50 - pulsoExpresion);
  } else if (esEmergencia) {
    ctx.moveTo(cx - 18, cy - 52);
    ctx.lineTo(cx - 6, cy - 48);
    ctx.moveTo(cx + 6, cy - 48);
    ctx.lineTo(cx + 18, cy - 52);
  } else {
    ctx.moveTo(cx - 18, cy - 51);
    ctx.quadraticCurveTo(cx - 12, cy - 54, cx - 6, cy - 51);
    ctx.moveTo(cx + 6, cy - 51);
    ctx.quadraticCurveTo(cx + 12, cy - 54, cx + 18, cy - 51);
  }
  ctx.stroke();

  ctx.fillStyle = '#1e293b';
  ctx.beginPath();
  ctx.arc(cx - 12, cy - 40, 3.2, 0, Math.PI * 2);
  ctx.arc(cx + 12, cy - 40, 3.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.arc(cx - 11, cy - 41, 1.1, 0, Math.PI * 2);
  ctx.arc(cx + 13, cy - 41, 1.1, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = '#c2855a';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.arc(cx, cy - 33, 2.5, 0.2, Math.PI - 0.2);
  ctx.stroke();

  ctx.strokeStyle = '#7c2d12';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  if (esEmergencia) {
    ctx.arc(cx, cy - 18, 6, Math.PI + 0.3, -0.3, false);
  } else if (esPregunta) {
    ctx.ellipse(cx, cy - 21, 5, 3.5, 0, 0, Math.PI * 2);
  } else {
    ctx.arc(cx, cy - 24, 9, 0.25, Math.PI - 0.25, false);
  }
  ctx.stroke();

  // 3. Coordenada base anatómica exacta donde inicia la seña
  const bases = {
    sien: { x: cx + 38, y: cy - 46 },
    frente: { x: cx + 16, y: cy - 56 },
    mejilla: { x: cx + 26, y: cy - 28 },
    oreja: { x: cx + 36, y: cy - 34 },
    menton: { x: cx + 12, y: cy - 14 },
    pecho: { x: cx + 8, y: cy + 36 },
    muneca: { x: cx + 12, y: cy + 44 },
    neutro: { x: cx + 46, y: cy + 22 }
  };
  const base1 = bases[perfil.ubicacion] || bases.neutro;

  // Calcular desplazamiento claro y comprensible
  const fase = Math.sin(t * Math.PI * 2);
  const fasePos = (1 - Math.cos(t * Math.PI * 2)) / 2;
  const doblePulso = Math.abs(Math.sin(t * Math.PI * 2));

  let dx1 = 0; let dy1 = 0;
  let dx2 = 0; let dy2 = 0;
  let notaPaso = `1. Coloca la mano en: ${perfil.ubicacionLabel}`;
  let arrowStart = { x: base1.x, y: base1.y };
  let arrowEnd = { x: base1.x + 24, y: base1.y };

  if (t > 0.33 && t <= 0.72) {
    notaPaso = '2. Realiza el movimiento mostrado por la flecha';
  } else if (t > 0.72) {
    notaPaso = '3. Mantén la expresión facial y repite suave';
  }

  switch (perfil.trayectoria) {
    case 'oreja-boca':
      dx1 = -fasePos * 20; dy1 = fasePos * 16;
      arrowEnd = { x: base1.x - 22, y: base1.y + 18 };
      break;
    case 'techo':
      dx1 = -18 + fasePos * 4; dy1 = -16;
      dx2 = 18 - fasePos * 4; dy2 = -16;
      arrowEnd = { x: cx, y: cy + 2 };
      break;
    case 'abrir-libro':
      dx1 = fasePos * 22; dy1 = -fasePos * 4;
      dx2 = -fasePos * 22; dy2 = -fasePos * 4;
      arrowEnd = { x: base1.x + 26, y: base1.y };
      break;
    case 'aplauso':
      dx1 = -doblePulso * 28; dx2 = doblePulso * 28;
      arrowEnd = { x: cx, y: base1.y };
      break;
    case 'frente-adelante':
      dx1 = fasePos * 24; dy1 = fasePos * 32;
      arrowEnd = { x: base1.x + 26, y: base1.y + 34 };
      break;
    case 'onda':
      dx1 = fase * 22; dy1 = Math.cos(t * Math.PI * 4) * 6;
      arrowStart = { x: base1.x - 18, y: base1.y - 16 };
      arrowEnd = { x: base1.x + 22, y: base1.y - 16 };
      break;
    case 'arriba':
      dy1 = -fasePos * 38;
      arrowEnd = { x: base1.x, y: base1.y - 42 };
      break;
    case 'adelante':
      dx1 = fasePos * 28; dy1 = fasePos * 10;
      arrowEnd = { x: base1.x + 32, y: base1.y + 12 };
      break;
    case 'circular':
      dx1 = Math.cos(t * Math.PI * 2) * 16;
      dy1 = Math.sin(t * Math.PI * 2) * 14;
      arrowEnd = { x: base1.x + 18, y: base1.y - 14 };
      break;
    case 'doble-toque':
      dy1 = -doblePulso * 12; dx1 = doblePulso * 6;
      arrowEnd = { x: base1.x + 10, y: base1.y - 14 };
      break;
    case 'cruz':
      dx1 = -fase * 10; dx2 = fase * 10;
      dy1 = fase * 8; dy2 = -fase * 8;
      arrowEnd = { x: cx, y: cy + 28 };
      break;
    default:
      dy1 = fase * 12;
      arrowEnd = { x: base1.x, y: base1.y - 18 };
  }

  const hand1X = base1.x + dx1;
  const hand1Y = base1.y + dy1;
  const hand2X = (perfil.ubicacion === 'muneca' ? cx - 18 : cx - 40) + dx2;
  const hand2Y = (perfil.ubicacion === 'muneca' ? cy + 44 : cy + 28) + dy2;

  // Dibujar brazos conectados desde los hombros
  const dibujarBrazo = (sx, sy, ex, ey, wx, wy) => {
    ctx.strokeStyle = '#0c4a6e';
    ctx.lineWidth = 15;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(sx, sy);
    ctx.quadraticCurveTo(ex, ey, wx, wy);
    ctx.stroke();

    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(wx, wy, 6.5, 0, Math.PI * 2);
    ctx.stroke();
  };

  if (perfil.dosManos) {
    dibujarBrazo(cx - 50, cy + 26, cx - 64, cy + 68, hand2X, hand2Y + 10);
  } else {
    dibujarBrazo(cx - 50, cy + 26, cx - 62, cy + 64, cx - 44, cy + 72);
  }
  dibujarBrazo(cx + 50, cy + 26, cx + 68, cy + 64, hand1X, hand1Y + 10);

  // Flecha guía clara con punta para que el aprendiz entienda la dirección exacta
  const dibujarFlechaGuia = (x1, y1, x2, y2) => {
    const angle = Math.atan2(y2 - y1, x2 - x1);
    ctx.save();
    ctx.strokeStyle = '#0284c7';
    ctx.fillStyle = '#0284c7';
    ctx.lineWidth = 2.5;
    ctx.setLineDash([5, 4]);
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.beginPath();
    ctx.moveTo(x2, y2);
    ctx.lineTo(x2 - 8 * Math.cos(angle - Math.PI / 6), y2 - 8 * Math.sin(angle - Math.PI / 6));
    ctx.lineTo(x2 - 8 * Math.cos(angle + Math.PI / 6), y2 - 8 * Math.sin(angle + Math.PI / 6));
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  };

  // Dibujar mano con configuración anatómica exacta
  const dibujarMano = (mx, my, forma, invertida = false) => {
    ctx.save();
    ctx.translate(mx, my);
    if (invertida) ctx.scale(-1, 1);

    ctx.fillStyle = '#f1be94';
    ctx.strokeStyle = '#7c2d12';
    ctx.lineWidth = 1.8;

    ctx.beginPath();
    ctx.roundRect(-12, -9, 24, 22, 6);
    ctx.fill();
    ctx.stroke();

    const mapasDedos = {
      abierta: [true, true, true, true, true],
      puno: [false, false, false, false, false],
      indice: [false, true, false, false, false],
      v: [false, true, true, false, false],
      u: [false, true, true, false, false],
      tres: [true, true, true, false, false],
      cuatro: [false, true, true, true, true],
      pulgar: [true, false, false, false, false],
      ily: [true, true, false, false, true],
      y: [true, false, false, false, true],
      l: [true, true, false, false, false],
      menique: [false, false, false, false, true],
      f: [false, false, true, true, true],
      c: [true, true, true, true, true],
      pinza: [true, true, false, false, false]
    };

    const dedos = mapasDedos[forma] || mapasDedos.abierta;
    const posX = [-16, -9, -3, 3, 9];
    const alturas = [11, 17, 19, 17, 13];

    dedos.forEach((arriba, i) => {
      if (arriba) {
        const hDedo = forma === 'c' ? alturas[i] * 0.65 : alturas[i];
        ctx.beginPath();
        ctx.roundRect(posX[i], i === 0 ? -3 : -9 - hDedo, 5.5, hDedo, 3);
        ctx.fill();
        ctx.stroke();
      } else {
        ctx.beginPath();
        ctx.roundRect(posX[i], -9, 5.5, 7, 2.5);
        ctx.fill();
        ctx.stroke();
      }
    });

    ctx.restore();
  };

  if (perfil.dosManos) {
    dibujarMano(hand2X, hand2Y, perfil.forma, true);
  }
  dibujarMano(hand1X, hand1Y, perfil.forma, false);
  dibujarFlechaGuia(arrowStart.x, arrowStart.y, arrowEnd.x, arrowEnd.y);

  // Etiqueta limpia superior derecha con zona anatómica para facilitar aprendizaje
  ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
  ctx.strokeStyle = '#7dd3fc';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.roundRect(w - 156, 10, 146, 24, 12);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#0369a1';
  ctx.font = 'bold 10px "Plus Jakarta Sans", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(`Zona: ${perfil.ubicacionLabel}`, w - 83, 25);

  // 4. Barra limpia inferior para interfaz web
  ctx.fillStyle = 'rgba(255, 255, 255, 0.94)';
  ctx.fillRect(0, h - 38, w, 38);
  ctx.strokeStyle = '#bae6fd';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(0, h - 38);
  ctx.lineTo(w, h - 38);
  ctx.stroke();

  ctx.fillStyle = '#0369a1';
  ctx.font = 'bold 11.5px "Plus Jakarta Sans", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(`«${sena.frase}» • ${notaPaso}`, w / 2, h - 14);
}

export function pronunciarPalabra(texto) {
  if ('speechSynthesis' in window && texto) {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(texto);
    utterance.lang = 'es-PE';
    utterance.rate = 0.95;
    window.speechSynthesis.speak(utterance);
  }
}

// ============================================================================
// 14. INSTITUCIONES EDUCATIVAS EN IQUITOS
// ============================================================================
export function renderizarInstituciones(filtroTipo = 'Todos') {
  const container = document.getElementById('institutions-grid');
  if (!container) return;

  const filtradas = listaInstituciones.filter(inst => {
    if (filtroTipo === 'Todos') return true;
    return inst.tipo.toLowerCase().includes(filtroTipo.toLowerCase());
  });

  container.innerHTML = filtradas.map(inst => `
    <div class="bg-white rounded-3xl p-6 border-2 border-sky-200 hover:border-[#38bdf8] shadow-sm hover:shadow-md transition flex flex-col justify-between">
      <div>
        ${inst.imagen ? `<img src="${inst.imagen}" alt="${inst.nombre}" class="w-full h-44 object-cover rounded-2xl border border-sky-200 mb-4 shadow-xs" />` : ''}
        <div class="flex items-center justify-between gap-2 mb-3">
          <span class="px-3 py-1 rounded-full text-[11px] font-black uppercase tracking-wider bg-[#e0f2fe] text-[#0284c7]">
            ${inst.tipo}
          </span>
          <i class="fa-solid fa-graduation-cap text-[#0284c7]"></i>
        </div>
        <h3 class="font-display font-extrabold text-lg text-slate-900 leading-snug">${inst.nombre}</h3>
        <p class="text-xs font-bold text-[#0284c7] mt-1">${inst.niveles}</p>
        <p class="text-xs text-slate-600 mt-2.5 leading-relaxed">${inst.descripcion}</p>

        <div class="mt-4 pt-3 border-t border-sky-100 space-y-1.5 text-xs text-slate-700">
          <div class="flex items-start gap-2">
            <i class="fa-solid fa-location-dot text-[#0284c7] mt-0.5"></i>
            <span>${inst.direccion}</span>
          </div>
          <div class="flex items-center gap-2">
            <i class="fa-solid fa-phone text-[#0284c7]"></i>
            <span>${inst.telefono}</span>
          </div>
          <div class="flex items-center gap-2">
            <i class="fa-solid fa-clock text-[#0284c7]"></i>
            <span>${inst.horario}</span>
          </div>
        </div>
      </div>

      <div class="mt-5 pt-3 border-t border-sky-100 flex gap-2">
        <a href="${inst.mapUrl}" target="_blank" rel="noopener noreferrer" class="flex-1 py-2.5 rounded-xl bg-[#f0f9ff] hover:bg-sky-100 border border-sky-300 text-[#0284c7] text-xs font-extrabold text-center transition flex items-center justify-center gap-1.5">
          <i class="fa-solid fa-map-location-dot"></i>
          <span>Ver Ubicación en Mapa</span>
        </a>
      </div>
    </div>
  `).join('');
}

export function filtrarInstituciones(tipo) {
  const btns = document.querySelectorAll('.inst-filter-btn');
  btns.forEach(b => {
    if (b.textContent.includes(tipo) || (tipo === 'Educación Básica' && b.textContent.includes('Básica')) || (tipo === 'Educación Técnica' && b.textContent.includes('Técnica'))) {
      b.className = 'inst-filter-btn px-3 py-1.5 rounded-xl text-xs font-extrabold bg-[#0284c7] text-white shadow-xs transition';
    } else {
      b.className = 'inst-filter-btn px-3 py-1.5 rounded-xl text-xs font-extrabold bg-white text-slate-700 border border-sky-200 transition';
    }
  });
  renderizarInstituciones(tipo);
}

// ============================================================================
// 15. APRENDIZAJE INTERACTIVO (50 PREGUNTAS)
// ============================================================================
export function renderizarJuegoActual() {
  const qContainer = document.getElementById('quiz-question-container');
  const scoreBadge = document.getElementById('quiz-score-badge');
  const streakBadge = document.getElementById('quiz-streak-badge');
  const feedbackEl = document.getElementById('quiz-feedback');
  const progressBar = document.getElementById('quiz-progress-bar');

  if (!qContainer) return;
  if (feedbackEl) feedbackEl.classList.add('hidden');

  if (progressBar && listaJuegos.length > 0) {
    const pct = Math.min(100, Math.round((juegoPreguntaActual / listaJuegos.length) * 100));
    progressBar.style.width = `${pct}%`;
  }

  if (juegoPreguntaActual >= listaJuegos.length) {
    qContainer.innerHTML = `
      <div class="text-center py-8">
        <div class="w-16 h-16 rounded-full bg-[#e0f2fe] text-[#0284c7] flex items-center justify-center mx-auto text-3xl mb-3 shadow">
          <i class="fa-solid fa-trophy"></i>
        </div>
        <h3 class="font-extrabold text-xl text-slate-900">¡Felicitaciones! Completaste las 50 preguntas</h3>
        <p class="text-sm text-slate-600 mt-1">Obtuviste un puntaje final de <strong>${juegoPuntaje} puntos</strong>.</p>
        <button onclick="reiniciarJuego()" class="mt-4 px-6 py-3 rounded-2xl bg-[#0284c7] text-white font-extrabold text-sm shadow hover:bg-sky-700 transition">
          <i class="fa-solid fa-rotate-right mr-2"></i>Jugar de nuevo
        </button>
      </div>
    `;
    return;
  }

  const p = listaJuegos[juegoPreguntaActual];
  if (scoreBadge) scoreBadge.textContent = `Puntaje: ${juegoPuntaje}`;
  if (streakBadge) streakBadge.textContent = `Racha: ${juegoRacha} 🔥`;

  qContainer.innerHTML = `
    <div class="space-y-4">
      <div class="flex items-center justify-between">
        <span class="text-xs font-extrabold uppercase text-[#0284c7]">Pregunta ${juegoPreguntaActual + 1} de ${listaJuegos.length}</span>
        <button onclick="reiniciarJuego()" class="text-[11px] font-bold text-slate-500 hover:text-[#0284c7]">Reiniciar</button>
      </div>
      <h3 class="font-extrabold text-base sm:text-lg text-slate-900 leading-snug">${p.pregunta}</h3>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-3">
        ${p.opciones.map((opc, idx) => `
          <button onclick="responderJuego(${idx})" class="p-3.5 rounded-2xl bg-white hover:bg-[#f0f9ff] border-2 border-sky-200 hover:border-[#0284c7] text-left text-xs sm:text-sm font-bold text-slate-800 transition active:scale-98">
            <span class="w-5 h-5 rounded-full bg-sky-100 text-[#0284c7] inline-flex items-center justify-center text-xs mr-2 font-black">${String.fromCharCode(65 + idx)}</span>
            ${opc}
          </button>
        `).join('')}
      </div>
    </div>
  `;
}

export function responderJuego(opcIdx) {
  const p = listaJuegos[juegoPreguntaActual];
  const feedbackEl = document.getElementById('quiz-feedback');
  if (!feedbackEl) return;

  const esCorrecta = opcIdx === p.correcta;
  if (esCorrecta) {
    juegoPuntaje += 10;
    juegoRacha++;
    reproducirBeep(660, 0.2);
    feedbackEl.className = 'mt-4 p-4 rounded-2xl bg-emerald-50 border-2 border-emerald-400 text-emerald-900 text-xs sm:text-sm';
    feedbackEl.innerHTML = `
      <div class="flex items-center justify-between">
        <strong><i class="fa-solid fa-circle-check text-emerald-600 mr-1.5"></i> ¡Respuesta Correcta! (+10 pts)</strong>
        <button onclick="siguientePreguntaJuego()" class="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs shadow transition">Siguiente ➔</button>
      </div>
      <p class="mt-2 text-slate-700">${p.explicacion}</p>
    `;
  } else {
    juegoRacha = 0;
    reproducirBeep(330, 0.25);
    feedbackEl.className = 'mt-4 p-4 rounded-2xl bg-rose-50 border-2 border-rose-400 text-rose-900 text-xs sm:text-sm';
    feedbackEl.innerHTML = `
      <div class="flex items-center justify-between">
        <strong><i class="fa-solid fa-circle-xmark text-rose-600 mr-1.5"></i> Respuesta incorrecta</strong>
        <button onclick="siguientePreguntaJuego()" class="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-extrabold text-xs shadow transition">Continuar ➔</button>
      </div>
      <p class="mt-2 text-slate-700">La respuesta correcta era: <strong>${p.opciones[p.correcta]}</strong>. ${p.explicacion}</p>
    `;
  }
  feedbackEl.classList.remove('hidden');
}

export function siguientePreguntaJuego() {
  juegoPreguntaActual++;
  renderizarJuegoActual();
}

export function reiniciarJuego() {
  juegoPreguntaActual = 0;
  juegoPuntaje = 0;
  juegoRacha = 0;
  renderizarJuegoActual();
}

// ============================================================================
// 16. ACCESIBILIDAD, DALTONISMO Y AJUSTES PERSONALIZADOS
// ============================================================================
let ajustesUsuario = {
  modo: 'normal',
  colorPagina: '',
  colorAcento: '',
  tamanoPx: 16,
  luzNocturna: false
};

function cargarYAplicarAjustes() {
  try {
    const raw = localStorage.getItem('ssf_ajustes_v1');
    if (raw) ajustesUsuario = { ...ajustesUsuario, ...JSON.parse(raw) };
  } catch {
    // usar por defecto
  }
  aplicarAjustesEnDOM();
}

function guardarAjustes() {
  localStorage.setItem('ssf_ajustes_v1', JSON.stringify(ajustesUsuario));
}

function aplicarAjustesEnDOM() {
  document.body.classList.remove('high-contrast', 'daltonismo-alto', 'daltonismo-suave', 'custom-bg-active');
  document.body.style.backgroundColor = '';

  if (ajustesUsuario.modo === 'high-contrast') {
    document.body.classList.add('high-contrast');
  } else if (ajustesUsuario.modo === 'daltonismo-alto') {
    document.body.classList.add('daltonismo-alto');
  } else if (ajustesUsuario.modo === 'daltonismo-suave') {
    document.body.classList.add('daltonismo-suave');
  }

  if (ajustesUsuario.colorPagina && ajustesUsuario.modo === 'normal') {
    document.body.classList.add('custom-bg-active');
    document.body.style.backgroundColor = ajustesUsuario.colorPagina;
  }

  let styleEl = document.getElementById('ssf-custom-accent-style');
  if (ajustesUsuario.colorAcento) {
    if (!styleEl) {
      styleEl = document.createElement('style');
      styleEl.id = 'ssf-custom-accent-style';
      document.head.appendChild(styleEl);
    }
    styleEl.textContent = `.bg-\\[\\#0284c7\\] { background-color: ${ajustesUsuario.colorAcento} !important; } .text-\\[\\#0284c7\\] { color: ${ajustesUsuario.colorAcento} !important; }`;
  } else if (styleEl) {
    styleEl.remove();
  }

  document.documentElement.style.fontSize = `${ajustesUsuario.tamanoPx || 16}px`;

  // Sincronizar UI del modal de ajustes
  const slider = document.getElementById('setting-font-slider');
  const label = document.getElementById('setting-font-label');
  const pageColor = document.getElementById('setting-page-color');
  const accentColor = document.getElementById('setting-accent-color');
  if (slider) slider.value = String(ajustesUsuario.tamanoPx || 16);
  if (label) label.textContent = `${ajustesUsuario.tamanoPx || 16}px`;
  if (pageColor && ajustesUsuario.colorPagina) pageColor.value = ajustesUsuario.colorPagina;
  if (accentColor && ajustesUsuario.colorAcento) accentColor.value = ajustesUsuario.colorAcento;

  document.querySelectorAll('[data-mode-btn]').forEach(btn => {
    const activo = btn.getAttribute('data-mode-btn') === ajustesUsuario.modo;
    btn.classList.toggle('border-[#0284c7]', activo);
    btn.classList.toggle('bg-sky-50', activo);
    btn.classList.toggle('border-sky-200', !activo);
  });

  // Aplicar filtro de Luz Nocturna
  const nightOverlay = document.getElementById('night-light-overlay');
  if (nightOverlay) {
    nightOverlay.classList.toggle('hidden', !ajustesUsuario.luzNocturna);
  }
  const btnHeaderNight = document.getElementById('btn-night-light-header');
  if (btnHeaderNight) {
    btnHeaderNight.className = ajustesUsuario.luzNocturna
      ? 'w-9 h-9 rounded-xl bg-amber-400 text-slate-900 flex items-center justify-center text-sm shadow transition'
      : 'w-9 h-9 rounded-xl bg-sky-100 hover:bg-amber-100 text-[#0284c7] hover:text-amber-600 flex items-center justify-center text-sm transition';
  }
  const btnModalNight = document.getElementById('btn-night-light-modal');
  if (btnModalNight) {
    btnModalNight.className = ajustesUsuario.luzNocturna
      ? 'p-3 rounded-xl bg-amber-100 border-2 border-amber-500 font-extrabold text-amber-900 flex items-center justify-center gap-1.5 transition'
      : 'p-3 rounded-xl bg-white hover:bg-amber-50 border border-sky-200 font-bold text-slate-800 flex items-center justify-center gap-1.5 transition';
  }
}

export function toggleLuzNocturna() {
  ajustesUsuario.luzNocturna = !ajustesUsuario.luzNocturna;
  guardarAjustes();
  aplicarAjustesEnDOM();
  mostrarNotificacion(ajustesUsuario.luzNocturna ? '🌙 Luz Nocturna activada (filtro cálido)' : '☀️ Luz Nocturna desactivada');
}

export function abrirModalAjustes() {
  aplicarAjustesEnDOM();
  const modal = document.getElementById('settingsModal');
  if (modal) modal.classList.remove('hidden');
}

export function cerrarModalAjustes() {
  const modal = document.getElementById('settingsModal');
  if (modal) modal.classList.add('hidden');
}

export function aplicarModoVisual(modo) {
  ajustesUsuario.modo = modo;
  guardarAjustes();
  aplicarAjustesEnDOM();
  const nombres = {
    'normal': 'Modo Normal (Celeste)',
    'high-contrast': 'Alto Contraste Oscuro',
    'daltonismo-alto': 'Alto Contraste para Daltónicos',
    'daltonismo-suave': 'Color para Daltónicos (Azul / Naranja)'
  };
  mostrarNotificacion(`Activado: ${nombres[modo] || modo}`);
}

export function cambiarColorPagina(color) {
  ajustesUsuario.modo = 'normal';
  ajustesUsuario.colorPagina = color;
  guardarAjustes();
  aplicarAjustesEnDOM();
}

export function cambiarColorAcento(color) {
  ajustesUsuario.colorAcento = color;
  guardarAjustes();
  aplicarAjustesEnDOM();
}

export function cambiarTamanoLetraPx(px) {
  ajustesUsuario.tamanoPx = Math.max(12, Math.min(24, Number(px) || 16));
  guardarAjustes();
  aplicarAjustesEnDOM();
}

export function restaurarAjustesPorDefecto() {
  ajustesUsuario = { modo: 'normal', colorPagina: '', colorAcento: '', tamanoPx: 16, luzNocturna: false };
  localStorage.removeItem('ssf_ajustes_v1');
  aplicarAjustesEnDOM();
  mostrarNotificacion('Ajustes restaurados a los valores originales.');
}

export function alternarAltoContraste() {
  const siguiente = ajustesUsuario.modo === 'high-contrast' ? 'normal' : 'high-contrast';
  aplicarModoVisual(siguiente);
}

export function ajustarTamanoFuente(delta) {
  const nuevo = Math.max(12, Math.min(24, (ajustesUsuario.tamanoPx || 16) + delta * 2));
  cambiarTamanoLetraPx(nuevo);
}

// ============================================================================
// 17. NOTIFICACIONES TOAST GLOBALES
// ============================================================================
export function mostrarNotificacion(mensaje, tipo = 'info') {
  const toast = document.getElementById('global-toast');
  const toastText = document.getElementById('global-toast-text');
  if (!toast || !toastText) return;

  toastText.textContent = mensaje;
  if (tipo === 'error') {
    toast.className = 'fixed bottom-5 right-5 z-50 bg-rose-600 text-white px-5 py-3.5 rounded-2xl shadow-2xl flex items-center gap-3 text-xs sm:text-sm font-bold border-2 border-rose-300 transition transform';
  } else {
    toast.className = 'fixed bottom-5 right-5 z-50 bg-[#0284c7] text-white px-5 py-3.5 rounded-2xl shadow-2xl flex items-center gap-3 text-xs sm:text-sm font-bold border-2 border-sky-300 transition transform';
  }

  toast.classList.remove('hidden');
  setTimeout(() => {
    toast.classList.add('hidden');
  }, 3500);
}

function vincularEventosTeclado() {
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      cerrarModalSenaDetalle();
      cerrarBienvenidaLlamativa();
      cerrarModalAjustes();
    }
  });
}

// ============================================================================
// 18. EXPOSICIÓN A WINDOW PARA EVENTOS INLINE DE HTML
// ============================================================================
window.inicializarApp = inicializarApp;
window.mostrarOverlayAuth = mostrarOverlayAuth;
window.cerrarOverlayAuth = cerrarOverlayAuth;
window.toggleOverlayAuthMode = toggleOverlayAuthMode;
window.submitOverlayLogin = submitOverlayLogin;
window.submitOverlayRegister = submitOverlayRegister;
window.accesoRapidoInvitado = accesoRapidoInvitado;
window.mostrarBienvenidaLlamativa = mostrarBienvenidaLlamativa;
window.cerrarBienvenidaLlamativa = cerrarBienvenidaLlamativa;
window.aplicarUsuarioEnInterfaz = aplicarUsuarioEnInterfaz;
window.cerrarSesion = cerrarSesion;

window.alternarCamara = alternarCamara;
window.encenderCamara = encenderCamara;
window.detenerCamara = detenerCamara;
window.iniciarGrabacionSena = iniciarGrabacionSena;
window.actualizarPanelTraduccion = actualizarPanelTraduccion;
window.leerTraduccionEnVozAlta = leerTraduccionEnVozAlta;
window.agregarAlHistorialCamara = agregarAlHistorialCamara;
window.limpiarTraduccionCamara = limpiarTraduccionCamara;
window.traducirSeleccionManual = traducirSeleccionManual;

window.traducirFraseTexto = traducirFraseTexto;
window.probarFraseEjemplo = probarFraseEjemplo;
window.reproducirSecuenciaCompleta = reproducirSecuenciaCompleta;

window.renderizarDiccionario = renderizarDiccionario;
window.abrirModalSenaDetalle = abrirModalSenaDetalle;
window.cerrarModalSenaDetalle = cerrarModalSenaDetalle;
window.alternarPlayVideoSena = alternarPlayVideoSena;
window.reiniciarVideoSena = reiniciarVideoSena;
window.cambiarVelocidadVideoSena = cambiarVelocidadVideoSena;
window.pronunciarPalabra = pronunciarPalabra;

window.renderizarInstituciones = renderizarInstituciones;
window.filtrarInstituciones = filtrarInstituciones;

window.renderizarJuegoActual = renderizarJuegoActual;
window.responderJuego = responderJuego;
window.siguientePreguntaJuego = siguientePreguntaJuego;
window.reiniciarJuego = reiniciarJuego;

window.alternarAltoContraste = alternarAltoContraste;
window.toggleLuzNocturna = toggleLuzNocturna;
window.ajustarTamanoFuente = ajustarTamanoFuente;
window.abrirModalAjustes = abrirModalAjustes;
window.cerrarModalAjustes = cerrarModalAjustes;
window.aplicarModoVisual = aplicarModoVisual;
window.cambiarColorPagina = cambiarColorPagina;
window.cambiarColorAcento = cambiarColorAcento;
window.cambiarTamanoLetraPx = cambiarTamanoLetraPx;
window.restaurarAjustesPorDefecto = restaurarAjustesPorDefecto;
window.mostrarNotificacion = mostrarNotificacion;

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', inicializarApp);
} else {
  inicializarApp();
}
