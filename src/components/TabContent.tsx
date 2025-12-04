import type { Appointment } from "../service/AppoimentService";
import { formatDate } from "../utils/date";
import AppointmentCard from "./AppoimentCard";
import CanceledCard from "./CanceledCard";
import CompletedCard from "./CompletedCard";

interface TabContentProps {
  appoiments: Appointment[];
}

export default function TabContent(props: TabContentProps) {
  return (
    <div className="tab-content appointment-tab-content">
      <div
        className="tab-pane fade show active"
        id="pills-upcoming"
        role="tabpanel"
        aria-labelledby="pills-upcoming-tab"
      >
        {/* Appointment List */}
        {props.appoiments.map((appoiment, index) => (
          <AppointmentCard
            image={appoiment.image}
            appointmentNumber={appoiment.appointmentNumber}
            name={appoiment.name}
            date={formatDate(appoiment.date)}
            email={appoiment.email}
            phone={appoiment.phone}
            key={index}
          />
        ))}
      </div>
      <div
        className="tab-pane fade"
        id="pills-cancel"
        role="tabpanel"
        aria-labelledby="pills-cancel-tab"
      >
        {props.appoiments.map((cancelledAppoiment, index) => (
          <CanceledCard
            image={cancelledAppoiment.image}
            appointmentNumber={cancelledAppoiment.appointmentNumber}
            name={cancelledAppoiment.name}
            date={formatDate(cancelledAppoiment.date)}
            key={index}
          />
        ))}
      </div>
      <div
        className="tab-pane fade"
        id="pills-complete"
        role="tabpanel"
        aria-labelledby="pills-complete-tab"
      >
        {props.appoiments.map((completedAppoiment, index) => (
          <CompletedCard
            image={completedAppoiment.image}
            appointmentNumber={completedAppoiment.appointmentNumber}
            name={completedAppoiment.name}
            date={formatDate(completedAppoiment.date)}
            key={index}
          />
        ))}
      </div>
    </div>
  );
}
