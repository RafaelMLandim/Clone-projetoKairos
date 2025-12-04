import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Header from "../../header";
import DoctorFooter from "../../common/doctorFooter";
import DoctorSidebar from "../sidebar";
import {
  doctordashboardprofile01,
  doctordashboardprofile04,
  doctordashboardprofile06,
} from "../../imagepath";
import ImageWithBasePath from "../../../../components/imageWithBasePath";
import PatientsCard from "../../../../components/PatientsCard";
import {
  getPatiantsBySearch,
  type Patient,
} from "../../../../service/PatientService";

const MyPatient: React.FC = (props) => {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [search, setSearch] = useState("");

  const fechPatiants = async () => {
    const respose = await getPatiantsBySearch({ search });
    setPatients(respose);
  };

  useEffect(() => {
    fechPatiants();
  }, [search]);

  return (
    <div>
      <Header {...props} />
      <>
        {/* Breadcrumb */}
        <div className="breadcrumb-bar">
          <div className="container">
            <div className="row align-items-center inner-banner">
              <div className="col-md-12 col-12 text-center">
                <nav aria-label="breadcrumb" className="page-breadcrumb">
                  <ol className="breadcrumb">
                    <li className="breadcrumb-item">
                      <Link to="/index">
                        <i className="isax isax-home-15" />
                      </Link>
                    </li>
                    <li className="breadcrumb-item" aria-current="page">
                      Doutor
                    </li>
                    <li className="breadcrumb-item active">Meus Pacientes</li>
                  </ol>
                  <h2 className="breadcrumb-title">Meus Pacientes</h2>
                </nav>
              </div>
            </div>
          </div>
          <div className="breadcrumb-bg">
            <ImageWithBasePath
              src="assets/img/bg/breadcrumb-bg-01.png"
              alt="img"
              className="breadcrumb-bg-01"
            />
            <ImageWithBasePath
              src="assets/img/bg/breadcrumb-bg-02.png"
              alt="img"
              className="breadcrumb-bg-02"
            />
            <ImageWithBasePath
              src="assets/img/bg/breadcrumb-icon.png"
              alt="img"
              className="breadcrumb-bg-03"
            />
            <ImageWithBasePath
              src="assets/img/bg/breadcrumb-icon.png"
              alt="img"
              className="breadcrumb-bg-04"
            />
          </div>
        </div>
        {/* /Breadcrumb */}
      </>

      {/* Page Content */}
      <div className="content doctor-content">
        <div className="container">
          <div className="row">
            <div className="col-lg-4 col-xl-3 theiaStickySidebar">
              {/* Profile Sidebar */}
              <DoctorSidebar />
              {/* /Profile Sidebar */}
            </div>
            <div className="col-lg-8 col-xl-9">
              <div className="dashboard-header">
                <h3>Meus Pacientes</h3>
                <ul className="header-list-btns">
                  <li>
                    <div className="input-block dash-search-input">
                      <input
                        type="text"
                        className="form-control"
                        placeholder="Search"
                        onChange={(event) => setSearch(event.target.value)}
                      />
                      <span className="search-icon">
                        <i className="fa-solid fa-magnifying-glass" />
                      </span>
                    </div>
                  </li>
                </ul>
              </div>
              <div className="tab-content appointment-tab-content grid-patient">
                <div>
                  <div className="row">
                    {patients.map((patient, index) => (
                      <PatientsCard
                        id={patient.id}
                        appointmentNumber={patient.appointmentNumber}
                        name={patient.name}
                        age={patient.age}
                        gender={patient.gender}
                        blood={patient.blood}
                        date={patient.date}
                        location={patient.location}
                        lastBooking={patient.lastBooking}
                        image={patient.image}
                        phone={patient.phone}
                        email={patient.email}
                        key={index}
                      />
                    ))}
                    <div className="col-md-12">
                      <div className="loader-item text-center">
                        <Link to="#" className="btn btn-load">
                          Load More
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
                <div
                  className="tab-pane fade"
                  id="pills-cancel"
                  role="tabpanel"
                  aria-labelledby="pills-cancel-tab"
                >
                  <div className="row">
                    {/* Appointment Grid */}
                    <div className="col-xl-4 col-lg-6 col-md-6 d-flex">
                      <div className="appointment-wrap appointment-grid-wrap">
                        <ul>
                          <li>
                            <div className="appointment-grid-head">
                              <div className="patinet-information">
                                <Link to="/doctor/patient-profile">
                                  <img
                                    src={doctordashboardprofile06}
                                    alt="User Image"
                                  />
                                </Link>
                                <div className="patient-info">
                                  <p>#Apt0006</p>
                                  <h6>
                                    <Link to="/doctor/patient-profile">
                                      Anderea Kearns
                                    </Link>
                                  </h6>
                                  <ul>
                                    <li>Age : 40</li>
                                    <li>Female</li>
                                    <li>B-</li>
                                  </ul>
                                </div>
                              </div>
                            </div>
                          </li>
                          <li className="appointment-info">
                            <p>
                              <i className="fa-solid fa-clock" />
                              26 Sep 2025 10.20 AM
                            </p>
                            <p className="mb-0">
                              <i className="fa-solid fa-location-dot" />
                              San Francisco, USA
                            </p>
                          </li>
                          <li className="appointment-action">
                            <div className="patient-book">
                              <p>
                                <i className="isax isax-calendar-1" />
                                Last Booking<span>11 Feb 2025</span>
                              </p>
                            </div>
                          </li>
                        </ul>
                      </div>
                    </div>
                    {/* /Appointment Grid */}
                    {/* Appointment Grid */}
                    <div className="col-xl-4 col-lg-6 col-md-6 d-flex">
                      <div className="appointment-wrap appointment-grid-wrap">
                        <ul>
                          <li>
                            <div className="appointment-grid-head">
                              <div className="patinet-information">
                                <Link to="/doctor/patient-profile">
                                  <img
                                    src={doctordashboardprofile01}
                                    alt="User Image"
                                  />
                                </Link>
                                <div className="patient-info">
                                  <p>#Apt0009</p>
                                  <h6>
                                    <Link to="/doctor/patient-profile">
                                      Darrell Tan
                                    </Link>
                                  </h6>
                                  <ul>
                                    <li>Age : 31</li>
                                    <li>Male</li>
                                    <li>AB+</li>
                                  </ul>
                                </div>
                              </div>
                            </div>
                          </li>
                          <li className="appointment-info">
                            <p>
                              <i className="fa-solid fa-clock" />
                              25 Aug 2025 10.45 AM
                            </p>
                            <p className="mb-0">
                              <i className="fa-solid fa-location-dot" />
                              San Antonio, USA
                            </p>
                          </li>
                          <li className="appointment-action">
                            <div className="patient-book">
                              <p>
                                <i className="isax isax-calendar-1" />
                                Last Booking<span>03 Jan 2025</span>
                              </p>
                            </div>
                          </li>
                        </ul>
                      </div>
                    </div>
                    {/* /Appointment Grid */}
                    {/* Appointment Grid */}
                    <div className="col-xl-4 col-lg-6 col-md-6 d-flex">
                      <div className="appointment-wrap appointment-grid-wrap">
                        <ul>
                          <li>
                            <div className="appointment-grid-head">
                              <div className="patinet-information">
                                <Link to="/doctor/patient-profile">
                                  <img
                                    src={doctordashboardprofile04}
                                    alt="User Image"
                                  />
                                </Link>
                                <div className="patient-info">
                                  <p>#Apt0004</p>
                                  <h6>
                                    <Link to="/doctor/patient-profile">
                                      Catherine Gracey
                                    </Link>
                                  </h6>
                                  <ul>
                                    <li>Age : 36</li>
                                    <li>Female</li>
                                    <li>AB-</li>
                                  </ul>
                                </div>
                              </div>
                            </div>
                          </li>
                          <li className="appointment-info">
                            <p>
                              <i className="fa-solid fa-clock" />
                              18 Oct 2025 12.20 PM
                            </p>
                            <p className="mb-0">
                              <i className="fa-solid fa-location-dot" />
                              Los Angeles, USA
                            </p>
                          </li>
                          <li className="appointment-action">
                            <div className="patient-book">
                              <p>
                                <i className="isax isax-calendar-1" />
                                Last Booking<span>27 Feb 2025</span>
                              </p>
                            </div>
                          </li>
                        </ul>
                      </div>
                    </div>
                    {/* /Appointment Grid */}
                    <div className="col-md-12">
                      <div className="loader-item text-center">
                        <Link to="#" className="btn btn-load">
                          Load More
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* /Page Content */}
      <DoctorFooter />
    </div>
  );
};

export default MyPatient;
