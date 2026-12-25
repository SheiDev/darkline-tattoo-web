INSERT INTO artistas (slug, nombre, estilo_es, estilo_en, bio_es, bio_en, foto)
VALUES
  (
    'rafael',
    'Rafael',
    'Realismo y línea fina',
    'Realism and fine line',
    'Soy tatuador profesional desde 2015, nací en Cumaná, Venezuela, y soy el creador de Darkline Ink Gallery. He explorado distintos estilos, pero mi pasión es el realismo en black and grey, especialmente el trabajo de sombras. También me inspiran el cine, la producción audiovisual y la música; soy guitarrista y encuentro en esas disciplinas nuevas formas de alimentar mi creatividad.',
    'I have been a professional tattoo artist since 2015. I was born in Cumaná, Venezuela, and I am the creator of Darkline Ink Gallery. I have explored different styles, but my passion is black and grey realism, especially shadow work. Film, audiovisual production, and music also inspire me; I am a guitarist, and I find in those disciplines new ways to feed my creativity.',
    'rafael.jpg'
  ),
  (
    'dariz',
    'Dariz Ink',
    'Color y geek',
    'Color and geek',
    'Soy tatuadora y me inspiran la ilustración, la pintura y el color. Me apasiona crear piezas llenas de vida, con un estilo que mezcla lo geek y lo colorido, y también disfruto mucho trabajar la línea fina. Para mí, cada tatuaje empieza con una idea que puedo dibujar, pintar y convertir en algo especial para llevar en la piel.',
    'I''m a tattoo artist, and illustration, painting, and color inspire me. I love creating pieces full of life, in a style that mixes geek and color, and I also really enjoy fine line. For me, every tattoo starts with an idea I can draw, paint, and turn into something special to wear on the skin.',
    'dariz.jpg'
  )
ON CONFLICT (slug) DO UPDATE SET
  nombre = EXCLUDED.nombre,
  estilo_es = EXCLUDED.estilo_es,
  estilo_en = EXCLUDED.estilo_en,
  foto = EXCLUDED.foto;

-- Placeholder trabajos (SVG symbols) are seeded only from asegurarContenido()
-- when the gallery is empty. Re-running this file must not resurrect deleted examples.
