import { patients } from "../fakedb/db";

export interface Patient {
  id: number;
  appointmentNumber: string;
  name: string;
  age: number;
  gender: string;
  blood: string;
  date: string;
  location: string;
  lastBooking: string;
  image: string;
  phone: string;
  email: string;
}

export const getPatiantsBySearch = async (params: {
  search: string;
}): Promise<Patient[]> => {
  return patients.filter((patient) =>
    patient.name.toLowerCase().includes(params.search.toLowerCase())
  );
};
