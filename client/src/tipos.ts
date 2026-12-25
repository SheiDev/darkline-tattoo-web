export type Idioma = "es" | "en";

export type Artista = {
  id: number;
  slug: string;
  nombre: string;
  estilo_es: string;
  estilo_en: string;
  bio_es: string;
  bio_en: string;
  foto: string;
  orden?: number;
};

export type Trabajo = {
  id: number;
  artista_id: number | null;
  titulo_es: string;
  titulo_en: string;
  detalle_es: string;
  detalle_en: string;
  simbolo: string;
  foto: string;
  artista_nombre?: string;
  artista_slug?: string;
  reciente?: boolean;
  curado?: boolean;
};

export type ListaTrabajos = {
  items: Trabajo[];
  page: number;
  limit: number;
  total: number;
};

export type DiaHorario = { dia: string; abre: string; cierra: string; cerrado: boolean };

export type FotoEstudio = {
  id: number;
  titulo_es: string;
  titulo_en: string;
  detalle_es: string;
  detalle_en: string;
  foto: string;
};

export type Viaje = {
  id: number;
  ciudad: string;
  detalle_es: string;
  detalle_en: string;
  fecha: string;
  fecha_fin: string | null;
  pais: string;
};

export type Video = { id: number; titulo_es: string; titulo_en: string; detalle_es: string; detalle_en: string; url: string; portada?: string };

export type FotoApartado = { id: number; foto: string; titulo_es: string; titulo_en: string; detalle_es: string; detalle_en: string };

export type Apartado = {
  id: number;
  titulo_es: string;
  titulo_en: string;
  texto_es: string;
  texto_en: string;
  visible: boolean;
  fotos: FotoApartado[];
};

export type Sitio = {
  horario: DiaHorario[];
  videos: Video[];
  viajes: Viaje[];
  estudio: FotoEstudio[];
  secciones: Apartado[];
  bloques: Record<string, boolean>;
  orden: string[];
  textos: Record<Idioma, Record<string, string>>;
  deposito_centavos?: number;
  hero_foto?: string;
};

export type Sesion = { activa: boolean; correo?: string; nombre?: string };

export type Filtro = "reciente" | "curado" | "todos";

export const ORDEN_BASE = ["bio", "artistas", "trabajos", "videos", "viajes", "agenda", "pago", "estudio", "resenas", "info", "contacto"];
export const DIAS = ["lun", "mar", "mie", "jue", "vie", "sab", "dom"] as const;
export const PAGE_SIZE = 5;
export const PAGE_SIZE_MOBILE = 4;
