/**
 * gallery.ts
 * Photos on /gallery. Shared by the client gallery (components/GalleryCatalog)
 * and the server page's ImageGallery schema, so captions stay in one place.
 * Captions describe what is actually in each photo.
 */

export type GalleryImage = { src: string; alt: string };

export const galleryImages: GalleryImage[] = [
  {
    src: '/assets/gallery/1.webp',
    alt: 'Patients in the waiting area at Metro-City Diagnostics, Meherpur, Silchar, beside the specialist OPD board',
  },
  {
    src: '/assets/gallery/2.webp',
    alt: 'Waiting lounge with seating along the front windows at Metro-City Diagnostics, Silchar',
  },
  {
    src: '/assets/gallery/3.webp',
    alt: 'Seating in the corridor waiting area at Metro-City Diagnostics, Silchar',
  },
  {
    src: '/assets/gallery/4.webp',
    alt: 'Reception counter and patient waiting area at Metro-City Diagnostics, Meherpur, Silchar',
  },
];
