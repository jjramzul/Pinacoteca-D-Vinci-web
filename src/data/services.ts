/**
 * Servicios: alimentan el carrusel de la home y las páginas /servicios/<slug>/.
 *
 * Fotos: cada servicio tiene su carpeta en src/assets/images/servicios/<slug>/
 * con archivos numerados (1.jpg, 2.jpg…). Se cargan solas en ese orden; la 1
 * es la del carrusel. Si una carpeta está vacía se usan las fotos de respaldo.
 */
import collageAvif from '@/assets/images/collage-contacto.jpg?w=480;960;1440&format=avif&quality=45&as=picture';
import collageBase from '@/assets/images/collage-contacto.jpg?w=480;960;1440&format=webp;jpg&as=picture';
import roomAvif from '@/assets/images/foto-servicios.jpg?w=480;900&format=avif&quality=45&as=picture';
import roomBase from '@/assets/images/foto-servicios.jpg?w=480;900&format=webp;jpg&as=picture';
import type { ImageContent, PictureAsset } from '@/types/media';
import type { ServiceDetail } from '@/types/content';

// Las opciones de import.meta.glob deben ser literales: Vite las analiza en build.
const avifPhotos = import.meta.glob<PictureAsset>(
  '/src/assets/images/servicios/*/*.{jpg,jpeg,png}',
  {
    eager: true,
    import: 'default',
    query: '?w=480;960;1440&withoutEnlargement&format=avif&quality=45&as=picture',
  },
);
const basePhotos = import.meta.glob<PictureAsset>(
  '/src/assets/images/servicios/*/*.{jpg,jpeg,png}',
  {
    eager: true,
    import: 'default',
    query: '?w=480;960;1440&withoutEnlargement&format=webp;jpg&as=picture',
  },
);

/** Antepone la fuente AVIF para que el navegador la prefiera si la soporta. */
function withAvif(avif: PictureAsset, base: PictureAsset): PictureAsset {
  return { sources: { ...avif.sources, ...base.sources }, img: base.img };
}

/** Fotos de la carpeta del servicio, ordenadas por su número (1, 2, …, 10). */
function photosOf(slug: string, alts: readonly string[], fallbackAlt: string): ImageContent[] {
  const prefix = `/src/assets/images/servicios/${slug}/`;
  const order = (path: string) => Number.parseInt(path.slice(prefix.length), 10) || 0;
  return Object.keys(basePhotos)
    .filter((path) => path.startsWith(prefix))
    .sort((a, b) => order(a) - order(b))
    .flatMap((path) => {
      const avif = avifPhotos[path];
      const base = basePhotos[path];
      return avif && base ? [withAvif(avif, base)] : [];
    })
    .map((picture, index) => ({
      picture,
      alt: alts[index] ?? `${fallbackAlt} (foto ${index + 1})`,
    }));
}

/** Respaldo mientras un servicio no tiene fotos propias. */
const fallbackPhotos: ImageContent[] = [
  {
    picture: withAvif(roomAvif, roomBase),
    alt: 'Público asistente a una exposición de pinturas en la sala de la Pinacoteca D’Vinci',
  },
  {
    picture: withAvif(collageAvif, collageBase),
    alt: 'Collage de talleres y obras en la Pinacoteca D’Vinci',
  },
];

function photosOrFallback(slug: string, alts: readonly string[], fallbackAlt: string) {
  const photos = photosOf(slug, alts, fallbackAlt);
  return photos.length > 0 ? photos : fallbackPhotos;
}

export const services: readonly ServiceDetail[] = [
  {
    slug: 'talleres',
    number: '01',
    title: 'Talleres de formación artística',
    category: 'Formación',
    summary:
      'Dibujo, pintura y escultura para desarrollar la sensibilidad y la creatividad a través de las técnicas artísticas, y despertar el impulso creador de cada alumno.',
    body: [
      'Se promueve la enseñanza de las artes plásticas en las diferentes formas de expresión artística: dibujo, pintura y escultura, principalmente.',
      'El propósito es desarrollar la sensibilidad y la creatividad por medio del manejo de las diferentes técnicas, incrementar las capacidades artísticas y fomentar hábitos y actitudes que ayuden al alumno a desarrollar sus destrezas y motiven su impulso creador.',
      'Motivamos a los alumnos para que busquen, a través del arte, elevar su autoestima, valorar su vida y la de los demás, y despertar el amor por la naturaleza desarrollando el gusto estético.',
    ],
    images: photosOrFallback(
      'talleres',
      [
        'Alumna pintando un paisaje en un caballete durante un taller de la Pinacoteca D’Vinci',
        'Joven pintando en la mesa del taller de formación artística',
        'Profesora guiando a los alumnos en la mesa del taller',
        'Alumnas pintando alrededor de la mesa del taller, rodeadas de obras',
        'Grupo de alumnos trabajando en el taller de pintura',
        'Alumna frente a un lienzo con un paisaje de montaña en el taller',
      ],
      'Taller de formación artística en la Pinacoteca D’Vinci',
    ),
    seoDescription:
      'Talleres de dibujo, pintura y escultura en Medellín para desarrollar la sensibilidad, la creatividad y el impulso creador a través de las artes plásticas.',
  },
  {
    slug: 'tertulias',
    number: '02',
    title: 'Tertulias culturales',
    category: 'Humanidades',
    summary:
      'Encuentros que integran lo teórico y lo vivencial, en un ambiente cálido que invita a la reflexión en el campo de las humanidades.',
    body: [
      'Desde sus inicios, las tertulias culturales fueron diseñadas con una metodología en la que se integran lo teórico y lo vivencial, en un ambiente psicológico cálido y con un sentido de integración que propicia, de manera ágil, el acercamiento a la reflexión en el campo de las humanidades.',
    ],
    images: photosOrFallback(
      'tertulias',
      [
        'Grupo de la tertulia cultural frente a una escultura en una plaza de Medellín',
        'Asistentes a la tertulia recorriendo el interior de una iglesia',
        'Participantes de la tertulia conversando alrededor de una mesa en la Pinacoteca',
        'Tertulia cultural con proyección en la sala de la Pinacoteca D’Vinci',
      ],
      'Tertulia cultural de la Pinacoteca D’Vinci',
    ),
    seoDescription:
      'Tertulias culturales en Medellín que integran lo teórico y lo vivencial para acercarse a la reflexión en el campo de las humanidades.',
  },
  {
    slug: 'terapia',
    number: '03',
    title: 'Terapia para el alma',
    category: 'Bienestar',
    // PENDIENTE: texto definitivo del servicio.
    summary:
      'Un espacio para encontrarse con uno mismo a través del arte. Muy pronto compartiremos todos los detalles.',
    body: [
      'Estamos preparando la descripción completa de este espacio. Mientras tanto, escríbenos y te contamos cómo participar.',
    ],
    images: photosOrFallback(
      'terapia',
      [
        'Participante mostrando el dibujo de colores que realizó en la sesión',
        'Grupo de adultos mayores dibujando alrededor de una mesa',
        'Participantes coloreando sus dibujos durante la sesión',
      ],
      'Sesión de Terapia para el alma en la Pinacoteca D’Vinci',
    ),
    seoDescription:
      'Terapia para el alma: un espacio de bienestar a través del arte en la Pinacoteca D’Vinci, Medellín.',
    pending: true,
  },
  {
    slug: 'otros',
    number: '04',
    title: 'Otros servicios',
    category: 'Más actividades',
    // PENDIENTE: texto y fotos definitivos del servicio.
    summary:
      'Otras actividades y servicios de la Pinacoteca. Muy pronto compartiremos todos los detalles.',
    body: [
      'Estamos preparando la información de estas actividades. Mientras tanto, escríbenos y te contamos todo lo que ofrecemos.',
    ],
    images: photosOrFallback('otros', [], 'Actividad de la Pinacoteca D’Vinci'),
    seoDescription:
      'Otras actividades y servicios culturales de la Pinacoteca D’Vinci en Medellín.',
    pending: true,
  },
];

export const servicePath = (service: Pick<ServiceDetail, 'slug'>) =>
  `/servicios/${service.slug}/` as const;

export const serviceTitle = (service: Pick<ServiceDetail, 'title'>) =>
  `${service.title} · Pinacoteca D’Vinci`;
