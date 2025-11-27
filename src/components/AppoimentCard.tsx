import { Link } from "react-router-dom";

interface AppointmentCardProps {
  image: string;
  appointmentNumber: string;
  name: string;
  date: string;
  email: string;
  phone: string;
}

export default function AppointmentCard(props: AppointmentCardProps) {
  return (
    <div className="appointment-wrap">
      <ul>
        <li>
          <div className="patinet-information">
            <Link to="/doctor/doctor-upcoming-appointment">
              <img src={props.image} alt="User Image" />
            </Link>
            <div className="patient-info">
              <p>{props.appointmentNumber}</p>
              <h6>
                <Link to="/doctor/doctor-upcoming-appointment">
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
        <li className="mail-info-patient">
          <ul>
            <li>
              <i className="fa-solid fa-envelope" />
              {props.email}
            </li>
            <li>
              <i className="fa-solid fa-phone" />
              {props.phone}
            </li>
          </ul>
        </li>
        <li className="appointment-action">
          <ul>
            <li>
              <Link to="/doctor/doctor-upcoming-appointment">
                <i className="fa-solid fa-eye" />
              </Link>
            </li>
            <li>
              <Link to="#">
                <i className="isax isax-messages-25" />
              </Link>
            </li>
            <li>
              <Link to="#">
                <i className="isax isax-close-circle5" />
              </Link>
            </li>
          </ul>
        </li>
        <li className="appointment-start">
          <Link to="/doctor/doctor-appointment-start" className="start-link">
            Start Now
          </Link>
        </li>
      </ul>
    </div>
  );
}
