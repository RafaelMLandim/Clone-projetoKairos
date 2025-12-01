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

export default function TabDays() {
  return (
    <div className="available-tab">
      <label className="form-label">Select Available days</label>
      <ul className="nav">
        {days.map((day, index) => (
          <li key={index}>
            <Link
              to="#"
              className={`${index === 0 ? "active" : ""}`}
              data-bs-toggle="tab"
              data-bs-target={day.dataTarget}
            >
              {day.day}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
