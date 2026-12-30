export interface SocialLink {
    type: string;    // "whatsapp" | "instagram" | "tiktok" | etc.
    label: string;   // "WhatsApp" | "Instagram"
    url: string;
}

export interface Recommended {
    name: string;
    role: string; // etiqueta bajo el nombre, p.ej. "Psicóloga"
    description: string;
    imgSrc: string; // site-root-relative: "assets/img/recomendados/recomendado_1.jpg"
    imgAlt: string; // igual al nombre
    socials: SocialLink[]; // subconjunto libre por recomendado
}

export const recommended: Recommended[] = [
    {
        name: "Mariana Tuma",
        role: "Psicóloga · Terapia en línea",
        description: "Espacio confidencial y profesional para acompañarte en ansiedad y depresión, estrés y crisis personales, migración, autoestima e identidad, duelos y relaciones de pareja.",
        imgSrc: "assets/img/recomendados/recomendado_1.jpg",
        imgAlt: "Mariana Tuma",
        socials: [
            { type: "whatsapp", label: "WhatsApp", url: "https://wa.me/525579528335" },
            { type: "instagram", label: "Instagram", url: "https://www.instagram.com/marianatuma.psicologa" },
        ],
    },
];
