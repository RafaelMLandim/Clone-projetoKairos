import { appointments } from "../fakedb/db";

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
