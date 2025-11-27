import { Link } from "react-router-dom";

interface CompletedCardProps {
  image: string;
  appointmentNumber: string;
  name: string;
  date: string;
}

export default function CompletedCard(props: CompletedCardProps) {
  return (
    <div className="appointment-wrap">
      <ul>
        <li>
          <div className="patinet-information">
            <Link to="/doctor/doctor-completed-appointment">
              <img src={props.image} alt="User Image" />
            </Link>
            <div className="patient-info">
              <p>{props.appointmentNumber}</p>
              <h6>
                <Link to="/doctor/doctor-completed-appointment">
                  {props.name}
                </Link>
              </h6>
            </div>
          </div>
        </li>
        <li className="appointment-info">
          <p>
            <i className="fa-solid fa-clock" />
            {props.date}
          </p>
          <ul className="d-flex apponitment-types">
            <li>General Visit</li>
            <li>Video Call</li>
          </ul>
        </li>
        <li className="appointment-detail-btn">
          <Link
            to="/doctor/doctor-completed-appointment"
            className="start-link"
          >
            View Details
          </Link>
        </li>
      </ul>
    </div>
  );
}
