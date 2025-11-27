import { Link } from "react-router-dom";

interface AppoimentCardGridProps {
  image: string;
  appointmentNumber: string;
  name: string;
  date: string;
}

export default function AppoimentCardGrid(props: AppoimentCardGridProps) {
  return (
    <div className="col-xl-4 col-lg-6 col-md-12 d-flex">
      <div className="appointment-wrap appointment-grid-wrap">
        <ul>
          <li>
            <div className="appointment-grid-head">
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
              <div className="grid-user-msg">
                <span className="video-icon">
                  <Link to="#">
                    <i className="fa-solid fa-video" />
                  </Link>
                </span>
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
            <div className="appointment-start">
              <Link
                to="/doctor/doctor-appointment-start"
                className="start-link"
              >
                Start Now
              </Link>
            </div>
          </li>
        </ul>
      </div>
    </div>
  );
}
