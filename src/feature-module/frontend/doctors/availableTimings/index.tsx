/* eslint-disable @typescript-eslint/no-explicit-any */
import Header from "../../header";
import DoctorSidebar from "../sidebar";
import DoctorFooter from "../../common/doctorFooter";
import { Link } from "react-router-dom";
import ImageWithBasePath from "../../../../components/imageWithBasePath";
import TabDays from "../../../../components/TabDays";
import TabContentDay from "../../../../components/TabContentDay";
import { useEffect, useState } from "react";

import { RemoveAvariableTimeModal } from "../../../../components/RemoveAvariableTimeModal";
import { deleteAvariableTimeByDay, getAvariableTimesByDoctor, saveAvariableTimeByDay, type AvariableTimesType } from "../../../../service/AvariableTimeService";

const AvailableTimings = (props: any) => {
  const [avariableTimes, setAvariableTimes] = useState<AvariableTimesType>({
    monday: [],
    tuesday: [],
    wednesday: [],
    thursday: [],
    friday: [],
    saturday: [],
    sunday: [],
  });
  const [selectedDay, setSelectedDay] = useState<
    | "monday"
    | "tuesday"
    | "wednesday"
    | "thursday"
    | "friday"
    | "saturday"
    | "sunday"
  >("monday");

  const addAvariableTime = async (
    inputText: string,
    day:
      | "monday"
      | "tuesday"
      | "wednesday"
      | "thursday"
      | "friday"
      | "saturday"
      | "sunday"
  ) => {
    await saveAvariableTimeByDay(inputText, "teste", day);
    setAvariableTimes((prev) => ({
      ...prev,
      [day]: [...prev[day], inputText],
    }));
  };

  const removeAvariableTimeByDay = async () => {
    await deleteAvariableTimeByDay(selectedDay);
    setAvariableTimes((prev) => ({ ...prev, [selectedDay]: [] }));
  };

  const feachAvariableTimes = async () => {
    const response = await getAvariableTimesByDoctor("Rafael");
    setAvariableTimes(response);
  };

  useEffect(() => {
    feachAvariableTimes();
  }, []);

  return (
    <>
      <div className="main-wrapper">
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
                      <li className="breadcrumb-item active">
                        Horários Disponíveis
                      </li>
                    </ol>
                    <h2 className="breadcrumb-title">Horários Disponíveis</h2>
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
                  <h3>Horários Disponíveis</h3>
                </div>
                <div className="appointment-tabs">
                  <ul className="nav available-nav">
                    <li className="nav-item" role="presentation">
                      <Link
                        className="nav-link active"
                        to="#"
                        data-bs-toggle="tab"
                        data-bs-target="#general-availability"
                      >
                        Disponibilidade
                      </Link>
                    </li>
                  </ul>
                </div>
                <div className="tab-content pt-0 timing-content">
                  {/* General Availability */}
                  <div
                    className="tab-pane fade show active"
                    id="general-availability"
                  >
                    <div className="card custom-card">
                      <div className="card-body">
                        <div className="card-header">
                          <h3>Selecione os horários disponíveis</h3>
                        </div>
                        <TabDays setSelectedDay={setSelectedDay} />
                        <div className="tab-content pt-0">
                          <TabContentDay
                            addAvariableTime={addAvariableTime}
                            day={"Segunda"}
                            avariableTimes={avariableTimes["monday"]}
                            id={"monday"}
                          />
                          <TabContentDay
                            addAvariableTime={addAvariableTime}
                            day={"Terça"}
                            avariableTimes={avariableTimes["tuesday"]}
                            id={"tuesday"}
                          />
                          <TabContentDay
                            addAvariableTime={addAvariableTime}
                            day={"Quarta"}
                            avariableTimes={avariableTimes["wednesday"]}
                            id={"wednesday"}
                          />
                          <TabContentDay
                            addAvariableTime={addAvariableTime}
                            day={"Quinta"}
                            avariableTimes={avariableTimes["thursday"]}
                            id={"thursday"}
                          />
                          <TabContentDay
                            addAvariableTime={addAvariableTime}
                            day={"Sexta"}
                            avariableTimes={avariableTimes["friday"]}
                            id={"friday"}
                          />
                          <TabContentDay
                            addAvariableTime={addAvariableTime}
                            day={"Sábado"}
                            avariableTimes={avariableTimes["saturday"]}
                            id={"saturday"}
                          />
                          <TabContentDay
                            addAvariableTime={addAvariableTime}
                            day={"Domingo"}
                            avariableTimes={avariableTimes["sunday"]}
                            id={"sunday"}
                          />
                          {/* /Slot */}
                          {/* provavelmente n usaremos esse trecho*/}
                          {/* <div className="form-wrap">
                            <label className="col-form-label">
                              Appointment Fees ($)
                            </label>
                            <input
                              type="text"
                              className="form-control"
                              defaultValue={254}
                            />
                          </div> */}
                          <div className="modal-btn text-end">
                            <Link
                              to="#"
                              className="btn btn-gray"
                              data-bs-toggle="modal"
                              data-bs-dismiss="modal"
                            >
                              Cancelar
                            </Link>
                            <button className="btn btn-primary prime-btn">
                              Salvar mudanças
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <DoctorFooter />
      </div>

      <RemoveAvariableTimeModal
        removeAvariableTimeByDay={removeAvariableTimeByDay}
      />
      {/* /Remove Slots */}
    </>
  );
};

export default AvailableTimings;
