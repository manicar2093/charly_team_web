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
        name: "Carla Méndez",
        role: "Entrenadora personal",
        description:
            "¡Especialista en hipertrofia y pérdida de grasa! Acompaña a cada cliente con rutinas a medida y seguimiento semanal.",
        imgSrc: "assets/img/success_stories/success_5.jpg",
        imgAlt: "Carla Méndez",
        socials: [
            { icon: "bx bxl-instagram", network: "Instagram", url: "https://www.instagram.com/charlycamposoficial/" },
            { icon: "bx bxl-tiktok", network: "TikTok", url: "https://vm.tiktok.com/ZML7yvA1C" },
        ],
    },
    {
        name: "Jorge Ramírez",
        role: "Nutricionista deportivo",
        description:
            "¡Diseña planes de alimentación adaptados a tu objetivo y tus condiciones! Nada de dietas milagro, solo ciencia y constancia.",
        imgSrc: "assets/img/success_stories/success_14.jpg",
        imgAlt: "Jorge Ramírez",
        socials: [
            { icon: "bx bxl-instagram", network: "Instagram", url: "https://www.instagram.com/charlycamposoficial/" },
            { icon: "bx bxl-facebook", network: "Facebook", url: "https://www.facebook.com/CharlyCamposOficial/" },
        ],
    },
    {
        name: "Lucía Fernández",
        role: "Fisioterapeuta",
        description:
            "¡Recuperación y prevención de lesiones para que entrenes sin miedo! Trabaja la movilidad y la técnica de cada movimiento.",
        imgSrc: "assets/img/coach/coach_5.jpg",
        imgAlt: "Lucía Fernández",
        socials: [
            { icon: "bx bxl-instagram", network: "Instagram", url: "https://www.instagram.com/charlycamposoficial/" },
            { icon: "bx bxl-twitter", network: "Twitter", url: "https://mobile.twitter.com/charlycamposj" },
            { icon: "bx bxl-youtube", network: "YouTube", url: "https://www.youtube.com/channel/UCW8l7V1gzNoT_rpjzUDEGIw/featured" },
        ],
    },
];
