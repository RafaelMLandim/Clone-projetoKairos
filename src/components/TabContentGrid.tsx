import type { Appointment } from "../service/AppoimentService";
import { formatDate } from "../utils/date";
import AppoimentCardCancelGrid from "./AppoimentCardCancelGrid";
import AppoimentCardCompletedGrid from "./AppoimentCardCompletedGrid";
import AppoimentCardGrid from "./AppoimentCardGrid";

interface TabContentGridProps {
  appoiments: Appointment[];
}

export default function TabContainerGrid(props: TabContentGridProps) {
  return (
    <div className="tab-content appointment-tab-content">
      <div
        className="tab-pane fade show active"
        id="pills-upcoming"
        role="tabpanel"
        aria-labelledby="pills-upcoming-tab"
      >
        <div className="row">
          {props.appoiments.map((appoiment, index) => (
            <AppoimentCardGrid
              image={appoiment.image}
              appointmentNumber={appoiment.appointmentNumber}
              name={appoiment.name}
              date={formatDate(appoiment.date)}
              key={index}
            />
          ))}
        </div>
      </div>

      <div
        className="tab-pane fade"
        id="pills-cancel"
        role="tabpanel"
        aria-labelledby="pills-cancel-tab"
      >
        <div className="row">
          {props.appoiments.map((appoiment, index) => (
            <AppoimentCardCancelGrid
              image={appoiment.image}
              appointmentNumber={appoiment.appointmentNumber}
              name={appoiment.name}
              date={formatDate(appoiment.date)}
              key={index}
            />
          ))}
        </div>
      </div>

      <div
        className="tab-pane fade"
        id="pills-complete"
        role="tabpanel"
        aria-labelledby="pills-complete-tab"
      >
        <div className="row">
          {props.appoiments.map((appoiment, index) => (
            <AppoimentCardCompletedGrid
              image={appoiment.image}
              appointmentNumber={appoiment.appointmentNumber}
              name={appoiment.name}
              date={formatDate(appoiment.date)}
              key={index}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
