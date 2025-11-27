import { Link } from "react-router-dom";

interface CanceledCardProps {
  image: string;
  appointmentNumber: string;
  name: string;
  date: string;
}

export default function CanceledCard(props: CanceledCardProps) {
  return (
    <div className="appointment-wrap">
      <ul>
        <li>
          <div className="patinet-information">
            <Link to="/doctor/doctor-cancelled-appointment">
              <img src={props.image} alt={`${props.name} profile`} />
            </Link>
            <div className="patient-info">
              <p>#{props.appointmentNumber}</p>
              <h6>
                <Link to="/doctor/doctor-cancelled-appointment">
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
            to="/doctor/doctor-cancelled-appointment"
            className="start-link"
          >
            View Details
          </Link>
        </li>
      </ul>
    </div>
  );
}
