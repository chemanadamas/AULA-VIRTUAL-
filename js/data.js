// Datos del catálogo (mock local — sin backend por ahora)

const CURRENCY = 'S/ ';

const DATA = [
  {
    id: 'anatomia',
    title: 'Anatomía aplicada a la exploración física',
    area: 'Ciencias básicas',
    level: 'Inicial',
    price: 0,
    thumb: 'Lámina anatómica',
    icon: 'anatomia',
    hours: '12 h',
    lessons: '18 clases',
    cert: 'Constancia gratuita',
    summary: 'Reparos anatómicos que realmente usas al examinar tórax, abdomen y extremidades.',
    long: 'Un recorrido por la anatomía que aparece en la práctica diaria: qué palpas, qué auscultas y por qué. Cada clase termina con la maniobra correspondiente demostrada sobre el paciente.'
  },
  {
    id: 'semiologia',
    title: 'Semiología clínica: del síntoma al diagnóstico',
    area: 'Clínica',
    level: 'Intermedio',
    price: 0,
    thumb: 'Consulta clínica',
    icon: 'semiologia',
    hours: '16 h',
    lessons: '24 clases',
    cert: 'Constancia gratuita',
    summary: 'Construye historias clínicas que ordenan el pensamiento en lugar de llenar casilleros.',
    long: 'El curso base del aula. Anamnesis dirigida, examen físico por sistemas y armado del diagnóstico diferencial con casos reales anonimizados de consultorio y emergencia.'
  },
  {
    id: 'ecg',
    title: 'ECG básico en 10 pasos',
    area: 'Cardiología',
    level: 'Inicial',
    price: 0,
    thumb: 'Trazado de ECG',
    icon: 'ecg',
    hours: '8 h',
    lessons: '14 clases',
    cert: 'Constancia gratuita',
    summary: 'Una secuencia fija de lectura para no olvidar nada frente al trazado.',
    long: 'Ritmo, frecuencia, eje, intervalos e isquemia en un orden que se vuelve automático. Incluye 40 trazados comentados de menor a mayor dificultad.'
  },
  {
    id: 'farmaco',
    title: 'Farmacología clínica y prescripción segura',
    area: 'Terapéutica',
    level: 'Intermedio',
    price: 180,
    thumb: 'Prescripción médica',
    icon: 'farmaco',
    hours: '20 h',
    lessons: '28 clases',
    cert: 'Certificado tutorizado',
    summary: 'Dosis, ajustes por función renal e interacciones que aparecen en cada receta.',
    long: 'Prescribir sin memorizar vademécum: criterios de elección, ajuste por comorbilidad, interacciones frecuentes y cómo explicar el tratamiento al paciente. Con evaluación de casos corregida por el docente.'
  },
  {
    id: 'suturas',
    title: 'Suturas y curaciones: taller quirúrgico básico',
    area: 'Cirugía',
    level: 'Intermedio',
    price: 240,
    thumb: 'Taller de suturas',
    icon: 'suturas',
    hours: '14 h',
    lessons: '16 clases',
    cert: 'Certificado tutorizado',
    summary: 'Técnica de nudo, elección de material y manejo de heridas paso a paso.',
    long: 'Taller filmado en primer plano: puntos simples, colchonero, subdérmico y sus indicaciones. Incluye protocolo de asepsia, anestesia local y seguimiento de la herida.'
  },
  {
    id: 'urgencias',
    title: 'Urgencias médicas: primeras dos horas',
    area: 'Emergencia',
    level: 'Avanzado',
    price: 320,
    thumb: 'Sala de emergencia',
    icon: 'urgencias',
    hours: '18 h',
    lessons: '22 clases',
    cert: 'Certificado tutorizado',
    summary: 'Estabilización inicial del paciente crítico con algoritmos que sí se recuerdan.',
    long: 'Vía aérea, shock, dolor torácico, alteración del sensorio e intoxicaciones. Simulaciones cronometradas y sesiones en vivo de discusión de casos cada quince días.'
  },
  {
    id: 'guardia-express',
    title: 'Checklist de guardia: evaluación clínica exprés',
    area: 'Guardia',
    level: 'Intermedio',
    price: 90,
    requireAccount: false,
    thumb: 'Checklist de guardia',
    icon: 'guardia',
    hours: '4 h',
    lessons: '6 clases',
    cert: 'Certificado de finalización',
    summary: 'Pago único y acceso inmediato: sin crear cuenta, directo a la pasarela de pago.',
    long: 'Un curso corto pensado para revisar justo antes de entrar a guardia: un checklist clínico de cabecera para la primera evaluación del paciente. Pago directo con acceso inmediato, sin necesidad de registrarte — ideal si solo necesitas el contenido puntual ahora mismo.'
  }
];

const MODULES = [
  'Encuadre del curso y cómo estudiarlo',
  'Fundamento clínico y errores frecuentes',
  'Procedimiento paso a paso',
  'Casos comentados',
  'Situaciones límite y derivación',
  'Evaluación final y cierre'
];

const FILTER_NAMES = ['Todos', 'Gratis', 'Con certificado', 'Sin cuenta', 'Cirugía'];

const PAYMENT_METHODS = [
  { key: 'tarjeta', label: 'Tarjeta', note: 'Visa · Mastercard' },
  { key: 'yape', label: 'Yape / Plin', note: 'Pago con QR' },
  { key: 'transfer', label: 'Transferencia', note: 'BCP · Interbank' }
];
