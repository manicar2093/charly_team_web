export interface SocialLink {
    icon: string; // clase boxicon, p.ej. "bx bxl-instagram"
    network: string; // etiqueta para aria-label, p.ej. "Instagram"
    url: string; // perfil absoluto, p.ej. "https://www.instagram.com/..."
}

export interface Collaborator {
    name: string;
    role: string; // etiqueta bajo el nombre, p.ej. "Entrenadora"
    description: string;
    imgSrc: string; // site-root-relative: "assets/img/colaboradores/colaborador_1.jpg"
    imgAlt: string; // igual al nombre
    socials: SocialLink[]; // subconjunto libre por colaborador
}

export const collaborators: Collaborator[] = [
    {
        name: "Mariana Tuma",
        role: "Psicóloga · Terapia en línea",
        description:
            "Espacio confidencial y profesional para acompañarte, entenderte y encontrar equilibrio. Te acompaño en: ansiedad y depresión, estrés y crisis personales, migración, autoestima e identidad, duelos y relaciones de pareja.",
        imgSrc: "assets/img/colaboradores/colaborador_1.jpg",
        imgAlt: "Mariana Tuma",
        socials: [
            { icon: "bx bxl-instagram", network: "Instagram", url: "https://www.instagram.com/marianatuma.psicologa" },
        ],
    },
];
