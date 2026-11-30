/**
 * Colecta "Una casa para D’Vinci": textos del banner superior y de la página /apoyar/.
 *
 * QR de Bancolombia: guarda la imagen como src/assets/images/apoyar/qr.png
 * (también vale .jpg, .jpeg, .webp o .svg). Se usa tal cual, sin recomprimir,
 * para que siga siendo legible. Mientras no exista, la página muestra un aviso
 * de "QR en camino" y el build lo advierte en consola.
 */
import type { CampaignContent } from '@/types/content';

// Las opciones de import.meta.glob deben ser literales: Vite las analiza en build.
const qrFiles = import.meta.glob<string>('/src/assets/images/apoyar/qr.{png,jpg,jpeg,webp,svg}', {
  eager: true,
  import: 'default',
  query: '?url',
});

/** URL del QR en el build, o undefined si aún no se ha añadido el archivo. */
export const campaignQr: string | undefined = Object.values(qrFiles)[0];

if (!campaignQr && import.meta.env.PROD) {
  console.warn(
    '⚠ Colecta: falta el QR de Bancolombia (src/assets/images/apoyar/qr.png). /apoyar/ mostrará "QR en camino".',
  );
}

export const campaign: CampaignContent = {
  path: '/apoyar/',
  banner: {
    message: [
      { em: 'Una casa para D’Vinci' },
      ' · Después de 45 años, necesitamos tu ayuda para seguir abiertos.',
    ],
    shortMessage: [{ em: 'Una casa para D’Vinci' }],
    ctaLabel: 'Quiero ayudar',
    shortCtaLabel: 'Ayúdanos',
  },
  eyebrow: 'Colecta',
  title: ['Una casa para ', { em: 'D’Vinci' }],
  lead: 'Durante 45 años, la Pinacoteca ha sido un lugar donde el arte se enseña, se comparte y transforma vidas en Medellín. Hoy necesitamos de ti para que sus puertas sigan abiertas.',
  story: [
    'Un día nos dijeron que teníamos que dejar la sede que por años fue nuestro hogar. Allí aprendieron, pintaron y se encontraron generaciones de alumnos, artistas y amigos.',
    'Desde ese mismo día, doña Margarita empezó a buscar un nuevo lugar. No ha sido fácil: los arriendos en Medellín están muy costosos y no es sencillo encontrar un espacio donde quepan los talleres y las obras.',
    'Encontramos una nueva sede y ya la estamos adecuando, pero sostenerla es un reto que no podemos asumir solos.',
    'Por eso abrimos esta colecta: para que la Pinacoteca D’Vinci no cierre después de 45 años y siga siendo una casa abierta para el arte.',
  ],
  usesTitle: 'En qué se usará tu aporte',
  uses: [
    {
      number: '01',
      title: 'Adecuar la nueva sede',
      description: 'Preparar el espacio para recibir de nuevo exposiciones, talleres y visitantes.',
    },
    {
      number: '02',
      title: 'Un fondo para la sede',
      description:
        'Reunir los recursos para adquirir la sede y que D’Vinci tenga, por fin, una casa propia.',
    },
  ],
  closing: 'Cada aporte, grande o pequeño, nos acerca a seguir abiertos.',
  signature: 'Con gratitud, Pinacoteca & Corporación D’Vinci',
  donate: {
    title: 'Dona con Bancolombia',
    instructions: 'Escanea este código desde la app de Bancolombia y elige el valor de tu aporte.',
    holderLabel: 'A nombre de',
    holder: 'Pinacoteca D’Vinci',
    note: '¿Lo estás viendo en el celular? Descarga el código y ábrelo desde la app.',
    downloadLabel: 'Descargar código QR',
    pendingTitle: 'Código QR en camino',
    pendingText: 'Muy pronto podrás donar desde aquí.',
  },
  statement: ['45 años abriendo las puertas al arte. ', { em: 'Ayúdanos a que no se cierren.' }],
  share: {
    label: 'Compartir por WhatsApp',
    message:
      'La Pinacoteca D’Vinci lleva 45 años abriendo las puertas al arte en Medellín y hoy necesita una casa. Puedes ayudar aquí:',
  },
  seo: {
    title: 'Una casa para D’Vinci · Colecta de la Pinacoteca D’Vinci',
    description:
      'Después de 45 años, la Pinacoteca D’Vinci tuvo que dejar su sede en Medellín. Ayúdanos a adecuar la nueva y a reunir un fondo para adquirirla.',
  },
};
