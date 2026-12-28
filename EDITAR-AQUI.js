// ESTE ES EL ARCHIVO CON SUS DATOS.
// Lo más fácil es abrir EDITOR.html y llenar las casillas.
// Si lo cambia a mano: escriba solo entre las comillas y no borre las comas.
window.PAGINA = {
  canal: "Alexis_fff",
  logo: "logo.webp",
  frase: "Free Fire, jugadas y diamantes de regalo. Sígame en todas.",
  correo: "",
  responsable: "",

  // Dirección de la página ya publicada, para el código QR.
  direccion: "https://alexis-fff.github.io/",

  // Para agregar un botón, copie una línea y péguela debajo.
  // Iconos: youtube, tiktok, instagram, facebook, whatsapp, discord, telegram, twitch, kick, x, sorteo, enlace
  botones: [
    { nombre: "YouTube", detalle: "Videos y directos", link: "https://www.youtube.com/channel/UCoE0Gjwvd4c0o0WCrdhkvdw", icono: "youtube", activo: true },
    { nombre: "Instagram", detalle: "Historias y avisos", link: "https://www.instagram.com/alexis_f.f.f/", icono: "instagram", activo: true },
    { nombre: "TikTok", detalle: "Clips y jugadas", link: "https://www.tiktok.com/@alexis_fff52", icono: "tiktok", activo: true },
    { nombre: "Facebook", detalle: "Página del canal", link: "", icono: "facebook", activo: true },
    { nombre: "Grupo de WhatsApp", detalle: "Avisos de los sorteos", link: "https://chat.whatsapp.com/BOpJntiX0YbHt7SrYiQALA", icono: "whatsapp", activo: true },
    { nombre: "Discord", detalle: "Para armar escuadra", link: "", icono: "discord", activo: false },
  ],

  // cierra: año-mes-día hora:minutos, hora de Colombia. Ejemplo: "2027-01-31 20:00"
  sorteo: {
    activo: true,
    titulo: "Diamantes, pases élite y más",
    premio: "Diamantes, pases élite y más premios de Free Fire para mis seguidores. Participar es gratis.",
    cierra: "",
    link: "",
    foto: "premio.jpg",
    autorizacion: "",
    pasos: [
      "Sígame en las redes de esta página.",
      "Busque la publicación del sorteo.",
      "Deje su ID de jugador en los comentarios.",
    ],
  },

  // Las fotos deben estar dentro de la carpeta "imagenes".
  personajes: [
    { nombre: "Sakura", foto: "sakura.webp" },
    { nombre: "Hip hop", foto: "hiphop.webp" },
    { nombre: "Veterano", foto: "veterano.webp" },
    { nombre: "Máscara", foto: "mascara.webp" },
    { nombre: "Kelly", foto: "kelly.webp" },
  ],

  // Frases de la cinta que se mueve.
  cinta: [
    "Se regalan diamantes",
    "Pases élite y más premios",
    "Participa Sorteos para seguidores",
    "Active la campanita  y sigame en todas las redes",
  ],

  colores: { fondo: "#080203", fuerte: "#ffc23d", acento: "#e8101c" },
};
