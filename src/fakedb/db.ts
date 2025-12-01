import { doctordashboardprofile01 } from "../feature-module/frontend/imagepath";

export interface Appointment {
  id: number;
  appointmentNumber: string;
  name: string;
  date: string;
  visitType: string;
  callType: string;
  image: string;
  phone: string;
  email: string;
  status: "cancelled" | "upcoming" | "completed";
}

export const getAppoimentsByFilters = async (params: {
  page: number;
  limit: number;
  status: "cancelled" | "upcoming" | "completed";
  date: string;
}) => {
  const [startStr, endStr] = params.date.split("-").map((d) => d.trim());

  const toISODate = (d: string) => {
    const [day, month, year] = d.split("/");
    return new Date(`${year}-${month}-${day}`);
  };

  const startDate = toISODate(startStr);
  const endDate = toISODate(endStr);
  endDate.setHours(23, 59, 59, 999);

  const appointmentByFilter = appointments.filter((appointment) => {
    if (appointment.status !== params.status) return false;
    const appointmentDate = new Date(appointment.date);
    return appointmentDate >= startDate && appointmentDate <= endDate;
  });

  const totalItens = appointmentByFilter.length;
  const start = (params.page - 1) * params.limit;
  const end = start + params.limit;
  const data = appointmentByFilter.slice(start, end);

  const totalPages = Math.ceil(totalItens / params.limit);

  const hasNextPage = end < totalItens;

  return { data, totalItens, hasNextPage, totalPages };
};

export const getAppoimentsLength = async () => {
  return {
    cancelled: appointments.filter(
      (appointment) => appointment.status === "cancelled"
    ).length,
    completed: appointments.filter(
      (appointment) => appointment.status === "completed"
    ).length,
    upcoming: appointments.filter(
      (appointment) => appointment.status === "upcoming"
    ).length,
  };
};

export const appointments: Appointment[] = [
  // ===== CANCELLED =====
  {
    id: 1,
    appointmentNumber: "Apt0001",
    name: "Adrian Silva",
    date: "2025-11-11T10:45:00.000Z",
    visitType: "General Visit",
    callType: "Video Call",
    image: doctordashboardprofile01,
    phone: "(11) 91234-5678",
    email: "adrian.silva@email.com",
    status: "cancelled",
  },
  {
    id: 2,
    appointmentNumber: "Apt0002",
    name: "Ana Costa",
    date: "2025-11-12T09:15:00.000Z",
    visitType: "Cardiology",
    callType: "In-person",
    image: doctordashboardprofile01,
    phone: "(61) 99555-2222",
    email: "ana.costa@email.com",
    status: "cancelled",
  },
  {
    id: 3,
    appointmentNumber: "Apt0003",
    name: "Lucas Andrade",
    date: "2025-11-13T11:30:00.000Z",
    visitType: "Dermatology",
    callType: "Video Call",
    image: doctordashboardprofile01,
    phone: "(31) 98444-1122",
    email: "lucas.andrade@email.com",
    status: "cancelled",
  },
  {
    id: 4,
    appointmentNumber: "Apt0004",
    name: "Bruna Martins",
    date: "2025-11-14T15:00:00.000Z",
    visitType: "Pediatrics",
    callType: "In-person",
    image: doctordashboardprofile01,
    phone: "(21) 98877-3355",
    email: "bruna.martins@email.com",
    status: "cancelled",
  },
  {
    id: 5,
    appointmentNumber: "Apt0005",
    name: "Renato Gomes",
    date: "2025-11-15T16:30:00.000Z",
    visitType: "Neurology",
    callType: "Video Call",
    image: doctordashboardprofile01,
    phone: "(41) 97766-4422",
    email: "renato.gomes@email.com",
    status: "cancelled",
  },
  {
    id: 6,
    appointmentNumber: "Apt0006",
    name: "Camila Dias",
    date: "2025-11-16T08:30:00.000Z",
    visitType: "Orthopedics",
    callType: "In-person",
    image: doctordashboardprofile01,
    phone: "(81) 98900-5544",
    email: "camila.dias@email.com",
    status: "cancelled",
  },

  // ===== UPCOMING =====
  {
    id: 7,
    appointmentNumber: "Apt0007",
    name: "Maria Oliveira",
    date: "2025-11-17T09:00:00.000Z",
    visitType: "Dermatology",
    callType: "In-person",
    image: doctordashboardprofile01,
    phone: "(21) 99876-5432",
    email: "maria.oliveira@email.com",
    status: "upcoming",
  },
  {
    id: 8,
    appointmentNumber: "Apt0008",
    name: "João Pereira",
    date: "2025-11-17T11:45:00.000Z",
    visitType: "Dental Check-up",
    callType: "Video Call",
    image: doctordashboardprofile01,
    phone: "(31) 98765-4321",
    email: "joao.pereira@email.com",
    status: "upcoming",
  },
  {
    id: 9,
    appointmentNumber: "Apt0009",
    name: "Cláudia Ramos",
    date: "2025-11-18T13:00:00.000Z",
    visitType: "Nutrition",
    callType: "In-person",
    image: doctordashboardprofile01,
    phone: "(51) 98400-1122",
    email: "claudia.ramos@email.com",
    status: "upcoming",
  },
  {
    id: 10,
    appointmentNumber: "Apt0010",
    name: "Daniel Ferreira",
    date: "2025-11-18T16:30:00.000Z",
    visitType: "Psychology",
    callType: "Video Call",
    image: doctordashboardprofile01,
    phone: "(85) 99211-7788",
    email: "daniel.ferreira@email.com",
    status: "upcoming",
  },
  {
    id: 11,
    appointmentNumber: "Apt0011",
    name: "Larissa Mendes",
    date: "2025-11-19T10:00:00.000Z",
    visitType: "General Visit",
    callType: "In-person",
    image: doctordashboardprofile01,
    phone: "(62) 99777-6655",
    email: "larissa.mendes@email.com",
    status: "upcoming",
  },
  {
    id: 12,
    appointmentNumber: "Apt0012",
    name: "Felipe Rocha",
    date: "2025-11-19T14:30:00.000Z",
    visitType: "Cardiology",
    callType: "Video Call",
    image: doctordashboardprofile01,
    phone: "(47) 98566-2233",
    email: "felipe.rocha@email.com",
    status: "upcoming",
  },
  {
    id: 13,
    appointmentNumber: "Apt0013",
    name: "Patrícia Lima",
    date: "2025-11-20T08:15:00.000Z",
    visitType: "Gynecology",
    callType: "In-person",
    image: doctordashboardprofile01,
    phone: "(91) 99633-5522",
    email: "patricia.lima@email.com",
    status: "upcoming",
  },

  // ===== COMPLETED =====
  {
    id: 14,
    appointmentNumber: "Apt0014",
    name: "Diego Barbosa",
    date: "2025-11-05T09:30:00.000Z",
    visitType: "Check-up",
    callType: "In-person",
    image: doctordashboardprofile01,
    phone: "(81) 98122-4455",
    email: "diego.barbosa@email.com",
    status: "completed",
  },
  {
    id: 15,
    appointmentNumber: "Apt0015",
    name: "Fernanda Alves",
    date: "2025-11-04T11:00:00.000Z",
    visitType: "Pediatrics",
    callType: "Video Call",
    image: doctordashboardprofile01,
    phone: "(31) 98888-9900",
    email: "fernanda.alves@email.com",
    status: "completed",
  },
  {
    id: 16,
    appointmentNumber: "Apt0016",
    name: "Thiago Costa",
    date: "2025-11-03T14:00:00.000Z",
    visitType: "Neurology",
    callType: "In-person",
    image: doctordashboardprofile01,
    phone: "(41) 97722-3344",
    email: "thiago.costa@email.com",
    status: "completed",
  },
  {
    id: 17,
    appointmentNumber: "Apt0017",
    name: "Juliana Nogueira",
    date: "2025-11-02T15:15:00.000Z",
    visitType: "Psychology",
    callType: "Video Call",
    image: doctordashboardprofile01,
    phone: "(27) 98123-5566",
    email: "juliana.nogueira@email.com",
    status: "completed",
  },
  {
    id: 18,
    appointmentNumber: "Apt0018",
    name: "Marcelo Brito",
    date: "2025-11-01T08:45:00.000Z",
    visitType: "General Visit",
    callType: "In-person",
    image: doctordashboardprofile01,
    phone: "(11) 99110-2299",
    email: "marcelo.brito@email.com",
    status: "completed",
  },
  {
    id: 19,
    appointmentNumber: "Apt0019",
    name: "Tatiane Moreira",
    date: "2025-10-31T13:45:00.000Z",
    visitType: "Ophthalmology",
    callType: "In-person",
    image: doctordashboardprofile01,
    phone: "(85) 99444-7777",
    email: "tatiane.moreira@email.com",
    status: "completed",
  },
  {
    id: 20,
    appointmentNumber: "Apt0020",
    name: "Rafael Duarte",
    date: "2025-10-30T16:00:00.000Z",
    visitType: "Dermatology",
    callType: "Video Call",
    image: doctordashboardprofile01,
    phone: "(48) 98855-6633",
    email: "rafael.duarte@email.com",
    status: "completed",
  },
];

export interface AvariableTimesType {
  monday: string[];
  tuesday: string[];
  wednesday: string[];
  thursday: string[];
  friday: string[];
  saturday: string[];
  sunday: string[];
}

const days = {
  monday: [
    "09:30",
    "10:00",
    "10:30",
    "11:00",
    "11:30",
    "14:00",
    "14:30",
    "15:00",
  ],
  tuesday: [
    "08:00",
    "08:30",
    "09:00",
    "09:30",
    "10:00",
    "14:00",
    "14:30",
    "15:00",
  ],
  wednesday: ["09:00", "09:30", "10:00", "10:30", "11:00", "16:00", "16:30"],
  thursday: ["08:00", "08:30", "09:00", "10:00", "10:30", "13:00", "13:30"],
  friday: ["09:00", "09:30", "10:00", "11:00", "11:30", "14:00", "15:00"],
  saturday: ["08:00", "08:30", "09:00", "10:00", "10:30"],
  sunday: ["09:00", "09:30", "10:00", "10:30"],
};
export const getAvariableTimesByDoctor = async (
  id: string
): Promise<AvariableTimesType> => {
  console.log("esse é o ", id);

  return days;
};

export const saveAvariableTimeByDay = async (
  value: string,
  id: string,
  day:
    | "monday"
    | "tuesday"
    | "wednesday"
    | "thursday"
    | "friday"
    | "saturday"
    | "sunday"
) => {
  console.log(id);
  days[day].push(value);
  console.log(days[day]);
};
