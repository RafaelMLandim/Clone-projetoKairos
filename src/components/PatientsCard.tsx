import { Link } from "react-router-dom";
import { formatDate } from "../utils/date";

interface PatientsCardProps {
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

export default function PatientsCard(props: PatientsCardProps) {
  return (
    <div className="col-xl-4 col-lg-6 col-md-6 d-flex">
      <div className="appointment-wrap appointment-grid-wrap">
        <ul>
          <li>
            <div className="appointment-grid-head">
              <div className="patinet-information">
                <Link to="/doctor/patient-profile">
                  <img src={props.image} alt="User Image" />
                </Link>
                <div className="patient-info">
                  <p>{props.appointmentNumber}</p>
                  <h6>
                    <Link to="/doctor/patient-profile">{props.name}</Link>
                  </h6>
                  <ul>
                    <li>{props.age}</li>
                    <li>{props.gender}</li>
                    <li>{props.blood}</li>
                  </ul>
                </div>
              </div>
            </div>
          </li>
          <li className="appointment-info">
            <p>
              <i className="fa-solid fa-clock" />
              {formatDate(props.date)}
            </p>
            <p className="mb-0">
              <i className="fa-solid fa-location-dot" />
              {props.location}
            </p>
          </li>
          <li className="appointment-action">
            <div className="patient-book">
              <p>
                <i className="isax isax-calendar-1" />
                Last Booking <span>{props.lastBooking}</span>
              </p>
            </div>
          </li>
        </ul>
      </div>
    </div>
  );
}
