export interface Appointment {
  id: string;
  week: string;
  type: string;
  healthCenter: string;
  date: string;
  time: string;
  doctor: string;
}

export const WEEKS = [
  "Semana 1-12",
  "Semana 13-24",
  "Semana 25-36",
  "Semana 37-40"
];

export const APPOINTMENT_TYPES = [
  { id: 'regular', title: 'Control regular', description: 'Seguimiento estándar del embarazo' },
  { id: 'risk', title: 'Alto riesgo', description: 'Control especializado con mayor duración' },
  { id: 'ultrasound', title: 'Ecografía', description: 'Examen de ultrasonido obstétrico' }
];

export const HEALTH_CENTERS = [
  "Hospital Rebagliati",
  "Milagros",
  "R Castilla",
  "Grau"
];

export const DOCTORS = [
  "Garay, P.",
  "Sánchez, L.",
  "Mendoza, R."
];
