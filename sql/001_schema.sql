CREATE TABLE IF NOT EXISTS artistas (
  id SERIAL PRIMARY KEY,
  slug TEXT NOT NULL UNIQUE,
  nombre TEXT NOT NULL,
  estilo_es TEXT NOT NULL DEFAULT '',
  estilo_en TEXT NOT NULL DEFAULT '',
  bio_es TEXT NOT NULL DEFAULT '',
  bio_en TEXT NOT NULL DEFAULT '',
  foto TEXT NOT NULL DEFAULT '',
  orden INTEGER NOT NULL DEFAULT 0
);

ALTER TABLE artistas ADD COLUMN IF NOT EXISTS orden INTEGER NOT NULL DEFAULT 0;

CREATE TABLE IF NOT EXISTS trabajos (
  id SERIAL PRIMARY KEY,
  artista_id INTEGER REFERENCES artistas (id) ON DELETE SET NULL,
  titulo_es TEXT NOT NULL,
  titulo_en TEXT NOT NULL,
  detalle_es TEXT NOT NULL DEFAULT '',
  detalle_en TEXT NOT NULL DEFAULT '',
  simbolo TEXT NOT NULL,
  reciente BOOLEAN NOT NULL DEFAULT FALSE,
  curado BOOLEAN NOT NULL DEFAULT FALSE,
  orden INTEGER NOT NULL DEFAULT 0
);

CREATE INDEX IF NOT EXISTS trabajos_artista_idx ON trabajos (artista_id);

CREATE UNIQUE INDEX IF NOT EXISTS trabajos_estudio_titulo_idx
  ON trabajos (titulo_es)
  WHERE artista_id IS NULL;

-- Una sola cuenta: unico siempre es verdadero y no puede repetirse.
CREATE TABLE IF NOT EXISTS administrador (
  correo TEXT NOT NULL,
  clave_hash TEXT NOT NULL,
  nombre TEXT NOT NULL DEFAULT '',
  unico BOOLEAN NOT NULL DEFAULT TRUE,
  CONSTRAINT administrador_unico_verdadero CHECK (unico),
  CONSTRAINT administrador_una_fila UNIQUE (unico)
);

ALTER TABLE administrador ADD COLUMN IF NOT EXISTS nombre TEXT NOT NULL DEFAULT '';
ALTER TABLE administrador ADD COLUMN IF NOT EXISTS recuperacion_hash TEXT;
ALTER TABLE administrador ADD COLUMN IF NOT EXISTS recuperacion_expira TIMESTAMPTZ;

CREATE TABLE IF NOT EXISTS solicitudes (
  id SERIAL PRIMARY KEY,
  tipo TEXT NOT NULL CHECK (tipo IN ('cita', 'asesoria')),
  artista TEXT NOT NULL,
  nombre TEXT NOT NULL,
  telefono TEXT NOT NULL,
  tinta TEXT NOT NULL CHECK (tinta IN ('negro', 'color')),
  tamano TEXT NOT NULL,
  zona TEXT NOT NULL,
  idea TEXT NOT NULL,
  cuando TEXT NOT NULL DEFAULT '',
  hora TEXT NOT NULL DEFAULT '',
  estado TEXT NOT NULL DEFAULT 'nueva',
  notas TEXT NOT NULL DEFAULT '',
  creada TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE solicitudes ADD COLUMN IF NOT EXISTS hora TEXT NOT NULL DEFAULT '';
ALTER TABLE solicitudes ADD COLUMN IF NOT EXISTS estado TEXT NOT NULL DEFAULT 'nueva';
ALTER TABLE solicitudes ADD COLUMN IF NOT EXISTS notas TEXT NOT NULL DEFAULT '';
ALTER TABLE solicitudes ADD COLUMN IF NOT EXISTS origen TEXT NOT NULL DEFAULT 'web';
ALTER TABLE solicitudes DROP CONSTRAINT IF EXISTS solicitudes_artista_check;

CREATE INDEX IF NOT EXISTS solicitudes_creada_idx ON solicitudes (creada DESC);

CREATE TABLE IF NOT EXISTS solicitud_historial (
  id SERIAL PRIMARY KEY,
  solicitud_id INTEGER NOT NULL REFERENCES solicitudes (id) ON DELETE CASCADE,
  evento TEXT NOT NULL CHECK (evento IN ('recibida', 'estado')),
  estado TEXT,
  creada TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS solicitud_historial_solicitud_idx
  ON solicitud_historial (solicitud_id, creada ASC, id ASC);

ALTER TABLE trabajos ADD COLUMN IF NOT EXISTS foto TEXT NOT NULL DEFAULT '';

CREATE TABLE IF NOT EXISTS horario (
  dia TEXT PRIMARY KEY CHECK (dia IN ('lun', 'mar', 'mie', 'jue', 'vie', 'sab', 'dom')),
  abre TEXT NOT NULL DEFAULT '',
  cierra TEXT NOT NULL DEFAULT '',
  cerrado BOOLEAN NOT NULL DEFAULT FALSE
);

CREATE TABLE IF NOT EXISTS videos (
  id SERIAL PRIMARY KEY,
  titulo TEXT NOT NULL,
  detalle TEXT NOT NULL DEFAULT '',
  url TEXT NOT NULL,
  portada TEXT NOT NULL DEFAULT '',
  orden INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS viajes (
  id SERIAL PRIMARY KEY,
  ciudad TEXT NOT NULL,
  detalle TEXT NOT NULL DEFAULT '',
  fecha TEXT NOT NULL DEFAULT '',
  fecha_fin TEXT NOT NULL DEFAULT '',
  pais TEXT NOT NULL DEFAULT '',
  orden INTEGER NOT NULL DEFAULT 0
);

ALTER TABLE viajes ADD COLUMN IF NOT EXISTS fecha TEXT NOT NULL DEFAULT '';
ALTER TABLE viajes ADD COLUMN IF NOT EXISTS fecha_fin TEXT NOT NULL DEFAULT '';
ALTER TABLE viajes ADD COLUMN IF NOT EXISTS pais TEXT NOT NULL DEFAULT '';
UPDATE viajes SET pais = 'KR' WHERE pais = '' AND UPPER(TRIM(ciudad)) IN ('SEUL', 'SEOUL');

CREATE TABLE IF NOT EXISTS secciones (
  id SERIAL PRIMARY KEY,
  titulo TEXT NOT NULL,
  texto TEXT NOT NULL DEFAULT '',
  visible BOOLEAN NOT NULL DEFAULT TRUE,
  orden INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS seccion_fotos (
  id SERIAL PRIMARY KEY,
  seccion_id INTEGER NOT NULL REFERENCES secciones (id) ON DELETE CASCADE,
  foto TEXT NOT NULL,
  titulo TEXT NOT NULL DEFAULT '',
  detalle TEXT NOT NULL DEFAULT '',
  orden INTEGER NOT NULL DEFAULT 0
);

ALTER TABLE seccion_fotos ADD COLUMN IF NOT EXISTS titulo TEXT NOT NULL DEFAULT '';
ALTER TABLE seccion_fotos ADD COLUMN IF NOT EXISTS detalle TEXT NOT NULL DEFAULT '';

CREATE TABLE IF NOT EXISTS estudio_fotos (
  id SERIAL PRIMARY KEY,
  titulo_es TEXT NOT NULL DEFAULT '',
  titulo_en TEXT NOT NULL DEFAULT '',
  detalle_es TEXT NOT NULL DEFAULT '',
  detalle_en TEXT NOT NULL DEFAULT '',
  foto TEXT NOT NULL DEFAULT '',
  orden INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS ajustes (
  clave TEXT PRIMARY KEY,
  valor TEXT NOT NULL
);

ALTER TABLE videos ADD COLUMN IF NOT EXISTS titulo_es TEXT NOT NULL DEFAULT '';
ALTER TABLE videos ADD COLUMN IF NOT EXISTS titulo_en TEXT NOT NULL DEFAULT '';
ALTER TABLE videos ADD COLUMN IF NOT EXISTS detalle_es TEXT NOT NULL DEFAULT '';
ALTER TABLE videos ADD COLUMN IF NOT EXISTS detalle_en TEXT NOT NULL DEFAULT '';
ALTER TABLE videos ADD COLUMN IF NOT EXISTS portada TEXT NOT NULL DEFAULT '';
UPDATE videos SET titulo_es = titulo, titulo_en = titulo WHERE titulo_es = '' AND titulo_en = '' AND titulo <> '';
UPDATE videos SET detalle_es = detalle, detalle_en = detalle WHERE detalle_es = '' AND detalle_en = '' AND detalle <> '';

ALTER TABLE viajes ADD COLUMN IF NOT EXISTS detalle_es TEXT NOT NULL DEFAULT '';
ALTER TABLE viajes ADD COLUMN IF NOT EXISTS detalle_en TEXT NOT NULL DEFAULT '';
UPDATE viajes SET detalle_es = detalle, detalle_en = detalle WHERE detalle_es = '' AND detalle_en = '' AND detalle <> '';

ALTER TABLE secciones ADD COLUMN IF NOT EXISTS titulo_es TEXT NOT NULL DEFAULT '';
ALTER TABLE secciones ADD COLUMN IF NOT EXISTS titulo_en TEXT NOT NULL DEFAULT '';
ALTER TABLE secciones ADD COLUMN IF NOT EXISTS texto_es TEXT NOT NULL DEFAULT '';
ALTER TABLE secciones ADD COLUMN IF NOT EXISTS texto_en TEXT NOT NULL DEFAULT '';
UPDATE secciones SET titulo_es = titulo, titulo_en = titulo WHERE titulo_es = '' AND titulo_en = '' AND titulo <> '';
UPDATE secciones SET texto_es = texto, texto_en = texto WHERE texto_es = '' AND texto_en = '' AND texto <> '';

ALTER TABLE seccion_fotos ADD COLUMN IF NOT EXISTS titulo_es TEXT NOT NULL DEFAULT '';
ALTER TABLE seccion_fotos ADD COLUMN IF NOT EXISTS titulo_en TEXT NOT NULL DEFAULT '';
ALTER TABLE seccion_fotos ADD COLUMN IF NOT EXISTS detalle_es TEXT NOT NULL DEFAULT '';
ALTER TABLE seccion_fotos ADD COLUMN IF NOT EXISTS detalle_en TEXT NOT NULL DEFAULT '';
UPDATE seccion_fotos SET titulo_es = titulo, titulo_en = titulo WHERE titulo_es = '' AND titulo_en = '' AND titulo <> '';
UPDATE seccion_fotos SET detalle_es = detalle, detalle_en = detalle WHERE detalle_es = '' AND detalle_en = '' AND detalle <> '';

CREATE TABLE IF NOT EXISTS sesion_admin (
  token_hash TEXT PRIMARY KEY,
  correo TEXT NOT NULL,
  expira TIMESTAMPTZ NOT NULL
);

CREATE INDEX IF NOT EXISTS sesion_admin_correo_idx ON sesion_admin (correo);

CREATE TABLE IF NOT EXISTS limite_intento (
  clave TEXT PRIMARY KEY,
  n INTEGER NOT NULL DEFAULT 0,
  desde TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  ultimo TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS pago_wompi (
  transaccion TEXT PRIMARY KEY,
  referencia TEXT NOT NULL DEFAULT '',
  estado TEXT NOT NULL,
  centavos INTEGER NOT NULL,
  moneda TEXT NOT NULL DEFAULT '',
  concepto TEXT NOT NULL DEFAULT 'deposito',
  solicitud_id INTEGER,
  nombre TEXT NOT NULL DEFAULT '',
  creado TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  actualizado TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
ALTER TABLE pago_wompi ADD COLUMN IF NOT EXISTS concepto TEXT NOT NULL DEFAULT 'deposito';
ALTER TABLE pago_wompi ADD COLUMN IF NOT EXISTS solicitud_id INTEGER;
ALTER TABLE pago_wompi ADD COLUMN IF NOT EXISTS nombre TEXT NOT NULL DEFAULT '';
ALTER TABLE pago_wompi ADD COLUMN IF NOT EXISTS creado TIMESTAMPTZ NOT NULL DEFAULT NOW();
CREATE INDEX IF NOT EXISTS pago_wompi_referencia_idx ON pago_wompi (referencia);
CREATE INDEX IF NOT EXISTS pago_wompi_actualizado_idx ON pago_wompi (actualizado DESC);
CREATE TABLE IF NOT EXISTS imagenes_subidas (
  nombre TEXT PRIMARY KEY,
  contenido BYTEA NOT NULL,
  creado TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
