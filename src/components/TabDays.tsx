/* eslint-disable @typescript-eslint/no-explicit-any */
import { Link } from "react-router-dom";

const days = [
  {
    day: "Segunda",
    dataTarget: "#monday",
  },
  {
    day: "Terça",
    dataTarget: "#tuesday",
  },
  {
    day: "Quarta",
    dataTarget: "#wednesday",
  },
  {
    day: "Quinta",
    dataTarget: "#thursday",
  },
  {
    day: "Sexta",
    dataTarget: "#friday",
  },
  {
    day: "Sábado",
    dataTarget: "#saturday",
  },
  {
    day: "Domingo",
    dataTarget: "#sunday",
  },
];

interface TabDaysProps {
  setSelectedDay: (
    day:
      | "monday"
      | "tuesday"
      | "wednesday"
      | "thursday"
      | "friday"
      | "saturday"
      | "sunday"
  ) => void;
}
export default function TabDays(props: TabDaysProps) {
  return (
    <div className="available-tab">
      <label className="form-label">Selecione os dias disponíveis</label>
      <ul className="nav">
        {days.map((day, index) => (
          <li key={index}>
            <Link
              to="#"
              className={`${index === 0 ? "active" : ""}`}
              data-bs-toggle="tab"
              data-bs-target={day.dataTarget}
              onClick={() =>
                props.setSelectedDay(day.dataTarget.split("#")[1] as any)
              }
            >
              {day.day}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
