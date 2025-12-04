/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable @typescript-eslint/no-explicit-any */
import Header from "../../header";
import DoctorSidebar from "../sidebar";
import DoctorFooter from "../../common/doctorFooter";
import { Link } from "react-router-dom";
import ImageWithBasePath from "../../../../components/imageWithBasePath";
import TabContent from "../../../../components/TabContent";
import { useEffect, useState } from "react";

import TabHead from "../../../../components/TabHead";
import Pagination from "../../../../components/Pagination";
import moment from "moment";
import TabContainerGrid from "../../../../components/TabContentGrid";
import { getAppoimentsByFilters, getAppoimentsLength, type Appointment } from "../../../../service/AppoimentService";

const Appointments = (props: any) => {
  const today = moment().format("DD/MM/YYYY");
  const [date, setDate] = useState(`${today} - ${today}`);

  const [cardType, setCardType] = useState<"defaut" | "grid">("defaut");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [appoiments, setAppoiments] = useState<Appointment[]>([]);
  const [appoimentsLength, setAppoimentsLength] = useState<{
    cancelled: number;
    completed: number;
    upcoming: number;
  }>({ cancelled: 0, completed: 0, upcoming: 0 });
  const [activeTab, setActiveTab] = useState<
    "upcoming" | "cancelled" | "completed"
  >("upcoming");

  const limit = 5;

  const fecthAppoimentLength = async () => {
    const data = await getAppoimentsLength();

    setAppoimentsLength(data);
  };

  const fecthAppoiment = async () => {
    const appoimentsData = await getAppoimentsByFilters({
      page,
      limit,
      status: activeTab,
      date,
    });
    setTotalPages(appoimentsData.totalPages);
    setAppoiments(appoimentsData.data);
  };

  useEffect(() => {
    setPage(1);
    fecthAppoiment();
  }, [date]);

  useEffect(() => {
    setPage(1);
    fecthAppoiment();
  }, [activeTab]);

  useEffect(() => {
    fecthAppoiment();
  }, [page]);

  useEffect(() => {
    fecthAppoiment();
    fecthAppoimentLength();
  }, []);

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
                    <li className="breadcrumb-item active">Agendamentos</li>
                  </ol>
                  <h2 className="breadcrumb-title">Agendamentos</h2>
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
      <div className="content">
        <div className="container">
          <div className="row">
            <div className="col-lg-4 col-xl-3 theiaStickySidebar">
              {/* Profile Sidebar */}
              <DoctorSidebar />
              {/* /Profile Sidebar */}
            </div>
            <div className="col-lg-8 col-xl-9">
              <div className="dashboard-header">
                <h3>Agendamentos</h3>
                <ul className="header-list-btns">
                  <li>
                    <div className="input-block dash-search-input">
                      <input
                        type="text"
                        className="form-control"
                        placeholder="Search"
                      />
                      <span className="search-icon">
                        <i className="fa-solid fa-magnifying-glass" />
                      </span>
                    </div>
                  </li>
                  <li>
                    <div
                      className="view-icons"
                      onClick={() => setCardType("defaut")}
                    >
                      <Link
                        to="#"
                        className={`${cardType === "defaut" ? "active" : ""}`}
                      >
                        <i className="isax isax-grid-7"></i>
                      </Link>
                    </div>
                  </li>
                  <li>
                    <div
                      className="view-icons"
                      onClick={() => setCardType("grid")}
                    >
                      <Link
                        to="#"
                        className={`${cardType === "grid" ? "active" : ""}`}
                      >
                        <i className="fa-solid fa-th" />
                      </Link>
                    </div>
                  </li>
                </ul>
              </div>
              {/* vai vir do back, por enquanto esses numeros ficam de exemplo */}
              <TabHead
                onClick={setActiveTab}
                upcoming={appoimentsLength.upcoming}
                cancelled={appoimentsLength.cancelled}
                completed={appoimentsLength.completed}
                date={date}
                setDate={setDate}
              />
              {cardType === "defaut" ? (
                <TabContent appoiments={appoiments} />
              ) : (
                <TabContainerGrid appoiments={appoiments} />
              )}
              <Pagination
                currentPage={page}
                totalPages={totalPages}
                onPageChange={setPage}
              />
            </div>
          </div>
        </div>
      </div>
      {/* /Page Content */}
      <DoctorFooter {...props} />
    </div>
  );
};

export default Appointments;
