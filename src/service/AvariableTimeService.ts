import { days } from "../fakedb/db";

export interface AvariableTimesType {
  monday: string[];
  tuesday: string[];
  wednesday: string[];
  thursday: string[];
  friday: string[];
  saturday: string[];
  sunday: string[];
}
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

export const deleteAvariableTimeByDay = async (
  day:
    | "monday"
    | "tuesday"
    | "wednesday"
    | "thursday"
    | "friday"
    | "saturday"
    | "sunday"
) => {
  days[day] = [];
};
