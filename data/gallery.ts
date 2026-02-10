export type GalleryImage = {
  src: string;
  alt: string;
};

export type GalleryAlbumContent = {
  title: string;
  description: string;
  sector: string;
  project: string;
  governorate: string;
};

export type GalleryAlbum = {
  id: string;
  slug: string;
  cover: GalleryImage;
  date: string;
  images: GalleryImage[];
  content: {
    en: GalleryAlbumContent;
    ar: GalleryAlbumContent;
  };
};

export const galleryAlbums: GalleryAlbum[] = [
  {
    id: "album-1",
    slug: "safe-learning-aden",
    cover: { src: "/images/stories/amina.jpg", alt: "Safe learning cover" },
    date: "2024-06-02",
    images: [
      { src: "/images/stories/amina.jpg", alt: "Safe learning 1" },
      { src: "/images/stories/omar.jpg", alt: "Safe learning 2" },
      { src: "/images/stories/lina.jpg", alt: "Safe learning 3" },
    ],
    content: {
      en: {
        title: "Safe learning spaces in Aden",
        description:
          "A photo album documenting the reopening of a safe learning center.",
        sector: "Education",
        project: "Back-to-Learning",
        governorate: "Aden",
      },
      ar: {
        title: "مساحات تعلم آمنة في عدن",
        description: "ألبوم صور يوثق إعادة افتتاح مركز تعلم آمن.",
        sector: "التعليم",
        project: "العودة للتعلم",
        governorate: "عدن",
      },
    },
  },
  {
    id: "album-2",
    slug: "mobile-clinics-taiz",
    cover: { src: "/images/stories/omar.jpg", alt: "Mobile clinics cover" },
    date: "2024-05-18",
    images: [
      { src: "/images/stories/omar.jpg", alt: "Mobile clinics 1" },
      { src: "/images/stories/amina.jpg", alt: "Mobile clinics 2" },
      { src: "/images/stories/lina.jpg", alt: "Mobile clinics 3" },
    ],
    content: {
      en: {
        title: "Mobile clinics in Taiz",
        description: "Field album from mobile health teams in rural areas.",
        sector: "Health",
        project: "Mobile Clinics",
        governorate: "Taiz",
      },
      ar: {
        title: "عيادات متنقلة في تعز",
        description: "ألبوم ميداني لفرق العيادات المتنقلة في المناطق الريفية.",
        sector: "الصحة",
        project: "العيادات المتنقلة",
        governorate: "تعز",
      },
    },
  },
  {
    id: "album-3",
    slug: "women-empowerment-hodeidah",
    cover: { src: "/images/stories/lina.jpg", alt: "Women empowerment cover" },
    date: "2024-04-22",
    images: [
      { src: "/images/stories/lina.jpg", alt: "Women empowerment 1" },
      { src: "/images/stories/amina.jpg", alt: "Women empowerment 2" },
      { src: "/images/stories/omar.jpg", alt: "Women empowerment 3" },
    ],
    content: {
      en: {
        title: "Women empowerment in Hodeidah",
        description: "Vocational training moments and community celebrations.",
        sector: "Protection",
        project: "Women’s Empowerment",
        governorate: "Hodeidah",
      },
      ar: {
        title: "تمكين النساء في الحديدة",
        description: "لقطات من التدريب المهني واحتفالات المجتمع.",
        sector: "الحماية",
        project: "تمكين النساء",
        governorate: "الحديدة",
      },
    },
  },
];

export const getAllGalleryAlbums = () => galleryAlbums;

export const getGalleryAlbumBySlug = (slug: string) =>
  galleryAlbums.find((album) => album.slug === slug || album.id === slug);
