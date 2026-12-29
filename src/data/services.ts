export interface Service {
	title: string;
	description: string;
}

export const services: Service[] = [
	{ title: "Biotest", description: "Conoce las condiciones actuales de tu cuerpo mediante un estudio llamado Biotest." },
	{ title: "Entrenamiento personalizado", description: "Deja que nuestros entrenadores te guíen a alcanzar tus objetivos." },
	{ title: "Plan de alimentación", description: "Qué y cuánto comer de acuerdo a tu objetivo y tus condiciones." },
	{ title: "Rutina de entrenamiento", description: "Mantén tu cuerpo fuerte y sano con un programa de actividad física." },
	{ title: "Servicio a distancia", description: "¿Tienes dudas? Contáctanos por redes sociales y te ayudaremos." },
];

export interface ServiceCta {
	text: string;
	href: string;
}

export const serviceCtas: ServiceCta[] = [
	{ text: "Ver suplementos", href: "/suplementos" },
	{ text: "Ver ropa", href: "/ropa" },
	{ text: "Ver expertos", href: "/expertos" },
];
