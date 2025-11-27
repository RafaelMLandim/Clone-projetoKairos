import DateFilter from "./DateFilter";

interface TabHeadProps {
  upcoming: number;
  cancelled: number;
  completed: number;
  date: string;
  setDate: (value: string) => void;

  onClick: (value: "upcoming" | "cancelled" | "completed") => void;
}

export default function TabHead(props: TabHeadProps) {
  return (
    <div className="appointment-tab-head">
      <div className="appointment-tabs">
        <ul className="nav nav-pills inner-tab " id="pills-tab" role="tablist">
          <li className="nav-item" role="presentation">
            <button
              className="nav-link active"
              id="pills-upcoming-tab"
              data-bs-toggle="pill"
              data-bs-target="#pills-upcoming"
              type="button"
              role="tab"
              aria-controls="pills-upcoming"
              aria-selected="false"
              onClick={() => props.onClick("upcoming")}
            >
              Em aberto<span>{props.upcoming}</span>
            </button>
          </li>
          <li className="nav-item" role="presentation">
            <button
              className="nav-link"
              id="pills-cancel-tab"
              data-bs-toggle="pill"
              data-bs-target="#pills-cancel"
              type="button"
              role="tab"
              aria-controls="pills-cancel"
              aria-selected="true"
              onClick={() => props.onClick("cancelled")}
            >
              Cancelados<span>{props.cancelled}</span>
            </button>
          </li>
          <li className="nav-item" role="presentation">
            <button
              className="nav-link"
              id="pills-complete-tab"
              data-bs-toggle="pill"
              data-bs-target="#pills-complete"
              type="button"
              role="tab"
              aria-controls="pills-complete"
              aria-selected="true"
              onClick={() => props.onClick("completed")}
            >
              Concluídos<span>{props.completed}</span>
            </button>
          </li>
        </ul>
      </div>
      <div className="filter-head">
        <DateFilter value={props.date} onChange={props.setDate} />
      </div>
    </div>
  );
}
