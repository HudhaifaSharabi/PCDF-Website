import { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'مؤسسة الرعاية النفسية التنموية | PCF',
    short_name: 'PCF',
    description: 'مؤسسة الرعاية النفسية التنموية - منظمة غير حكومية تقدم الإغاثة الطارئة والرعاية الصحية والتعليم وبرامج الحماية',
    start_url: '/',
    display: 'standalone',
    background_color: '#f7f7f7',
    theme_color: '#17a3dd',
    orientation: 'portrait-primary',
    icons: [
      {
        src: '/logo.svg',
        sizes: 'any',
        type: 'image/svg+xml',
      },
    ],
    lang: 'ar',
    dir: 'rtl',
    categories: ['humanitarian', 'ngo', 'charity'],
  };
}
