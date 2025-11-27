import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useLocation } from "react-router-dom";

const NavLinks: React.FC = () => {
  // const [menu, setMenu] = useState(false);
  const [isSideMenu, setSideMenu] = useState("");
  // const [isSideDoctor, setSideDoctor] = useState("");
  // const [isSideMenuone, setSideMenuone] = useState("");
  // const [isSideMenutwo, setSideMenutwo] = useState("");
  // const [isSideMenuthree, setSideMenuthree] = useState("");
  // const [isSideMenufour, setSideMenufour] = useState("");
  // const [sideMenufive, setSideMenufive] = useState("");
  // const [isSideSearch, setSideSearch] = useState("");
  // const [isSidebooking, setSideBooking] = useState("");
  // Rest of your code that uses pathnames
  const Location = useLocation();
  const pathnames = Location.pathname;

  const url = pathnames.split("/").slice(0, -1).join("/");
  const onhandleCloseMenu = () => {
    const root = document.getElementsByTagName("html")[0];
    root.classList.remove("menu-opened");
  };
  // const toggleSidebarbooking = (value: string) => {
  //   setSideBooking(value);
  // };
  // const toggleSidebarDoctor = (value: string) => {
  //   setSideDoctor(value);
  // };
  // const toggleSidebarthree = (value: string) => {
  //   setSideMenuthree(value);
  // };
  const toggleSidebar = (value: string) => {
    setSideMenu(value);
  };
  // const toggleSidebarfour = (value: string) => {
  //   setSideMenufour(value);
  // };
  // const toggleSidebarfive = (value: string) => {
  //   setSideMenufive(value);
  // };
  // const toggleSidebarone = (value: string) => {
  //   setSideMenuone(value);
  // };
  // const toggleSidebartwo = (value: string) => {
  //   setSideMenutwo(value);
  // };
  // const toggleSidebarsearch = (value: string) => {
  //   setSideSearch(value);
  // };
  return (
    <>
      <li className={`has-submenu megamenu  `}>
        <Link to="#">Home</Link>
      </li>

      <li className={`has-submenu ${url.includes("/doctor") ? "active" : ""}`}>
        <Link
          to="#"
          className={isSideMenu == "doctors" ? "subdrop " : ""}
          onClick={() =>
            toggleSidebar(isSideMenu == "doctors" ? "submenu" : "doctors")
          }
          onMouseEnter={() =>
            toggleSidebar(isSideMenu == "doctors" ? "submenu" : "doctors")
          }
        >
          Doctors <i className="fas fa-chevron-down" />
        </Link>
        <ul
          className={`${
            isSideMenu == "doctors" ? "submenu d-block" : "submenu"
          }`}
        >
          <li
            className={
              pathnames.includes("doctor-dashboard") ||
              pathnames.includes("doctor-specialities")
                ? "active"
                : ""
            }
          >
            <Link
              to="/doctor/doctor-dashboard"
              onClick={() => onhandleCloseMenu()}
            >
              Doctor Dashboard
            </Link>
          </li>
          <li
            className={
              pathnames.includes("appointments") ||
              pathnames.includes("doctor-request")
                ? "active"
                : ""
            }
          >
            <Link to="/doctor/appointments" onClick={() => onhandleCloseMenu()}>
              Appointments
            </Link>
          </li>
          <li
            className={pathnames.includes("available-timings") ? "active" : ""}
          >
            <Link
              to="/doctor/available-timings"
              onClick={() => onhandleCloseMenu()}
            >
              Available Timing
            </Link>
          </li>
          <li className={pathnames.includes("my-patients") ? "active" : ""}>
            <Link to="/doctor/my-patients" onClick={() => onhandleCloseMenu()}>
              Patients List
            </Link>
          </li>

          {/* pode ser util no futuro (invoices) */}
          {/* <li className={pathnames.includes("invoices") ? "active" : ""}>
              <Link to="/doctor/invoices" onClick={() => onhandleCloseMenu()}>
                Invoices
              </Link>
            </li> */}
          <li className={pathnames.includes("profile-setting") ? "active" : ""}>
            <Link
              to="/doctor/profile-setting"
              onClick={() => onhandleCloseMenu()}
            >
              Profile Settings
            </Link>
          </li>
          {/* pode ser util no futuro (review)
            <li className={pathnames.includes("review") ? "active" : ""}>
              <Link to="/doctor/review" onClick={() => onhandleCloseMenu()}>
                Reviews
              </Link>
            </li> */}
          <li className={pathnames.includes("doctor-register") ? "active" : ""}>
            <Link
              to="/doctor/doctor-register"
              onClick={() => onhandleCloseMenu()}
            >
              Doctor Register
            </Link>
          </li>
        </ul>
      </li>

      {/* <li className={`has-submenu ${url.includes("/pages") ? "active" : ""}`}>
        <Link
          to="#"
          className={isSideMenu == "pages" ? "subdrop" : ""}
          onMouseEnter={() =>
            toggleSidebar(isSideMenu == "pages" ? "submenu" : "pages")
          }
        >
          Pages <i className="fas fa-chevron-down" />
        </Link>
        {isSideMenu == "pages" ? (
          <ul
            className={`${
              isSideMenu == "pages" ? "submenu d-block" : "submenu"
            }`}
          >
            <li className={`${pathnames.includes("/aboutus") ? "active" : ""}`}>
              <Link to="/pages/aboutus" onClick={() => onhandleCloseMenu()}>
                About Us
              </Link>
            </li>
            <li
              className={`${pathnames.includes("/contactus") ? "active" : ""}`}
            >
              <Link to="/pages/contactus" onClick={() => onhandleCloseMenu()}>
                Contact Us
              </Link>
            </li>
            <li
              className={`has-submenu ${
                pathnames.includes("/call") ? "active" : ""
              }`}
            >
              <Link
                to="#"
                className={isSideMenuthree == "blank-page" ? "subdrop" : ""}
                onClick={() =>
                  toggleSidebarthree(
                    isSideMenuthree == "blank-page" ? "" : "blank-page"
                  )
                }
              >
                Other Pages{" "}
              </Link>
              {isSideMenuthree == "blank-page" ? (
                <ul
                  className={
                    isSideMenuthree == "blank-page"
                      ? "submenu d-block"
                      : "submenu"
                  }
                >
                  <li
                    className={`${
                      pathnames.includes("/blank-page") ? "active" : ""
                    }`}
                  >
                    <Link
                      to="/pages/blank-page"
                      onClick={() => onhandleCloseMenu()}
                    >
                      Starter Page
                    </Link>
                  </li>
                  <li
                    className={
                      pathnames.includes("/pricing-plan") ? "active" : ""
                    }
                  >
                    <Link
                      to="/pages/pricing-plan"
                      onClick={() => onhandleCloseMenu()}
                    >
                      Pricing Plan
                    </Link>
                  </li>
                  <li
                    className={pathnames.includes("/contactus") ? "active" : ""}
                  >
                    <Link to="/pages/faq" onClick={() => onhandleCloseMenu()}>
                      FAQ
                    </Link>
                  </li>
                  <li
                    className={
                      pathnames.includes("maintenance") ? "active" : ""
                    }
                  >
                    <Link
                      to="/pages/maintenance"
                      onClick={() => onhandleCloseMenu()}
                    >
                      Maintenance
                    </Link>
                  </li>
                  <li className={pathnames.includes("login") ? "active" : ""}>
                    <Link
                      to="/pages/comingsoon"
                      onClick={() => onhandleCloseMenu()}
                    >
                      Coming Soon
                    </Link>
                  </li>
                  <li
                    className={pathnames.includes("/register") ? "active" : ""}
                  >
                    <Link to="/pages/terms" onClick={() => onhandleCloseMenu()}>
                      Terms & Condition
                    </Link>
                  </li>
                  <li
                    className={`${
                      pathnames === "/forgot-password" ? "active" : ""
                    }`}
                  >
                    <Link
                      to="/pages/privacy-policy"
                      onClick={() => onhandleCloseMenu()}
                    >
                      Privacy Policy
                    </Link>
                  </li>
                  <li
                    className={`${
                      pathnames.includes("/component") ? "active" : ""
                    }`}
                  >
                    <Link
                      to="/pages/component"
                      onClick={() => onhandleCloseMenu()}
                    >
                      Components
                    </Link>
                  </li>
                </ul>
              ) : (
                ""
              )}
            </li>
            <li
              className={`has-submenu ${
                pathnames.includes("/authentication") ? "active" : ""
              }`}
            >
              <Link
                to="#"
                className={isSideMenufour == "authentication" ? "subdrop" : ""}
                onClick={() =>
                  toggleSidebarfour(
                    isSideMenufour == "authentication" ? "" : "authentication"
                  )
                }
              >
                Authentication{" "}
              </Link>
              {isSideMenufour == "authentication" ? (
                <ul
                  className={
                    isSideMenufour == "authentication"
                      ? "submenu d-block"
                      : "submenu"
                  }
                >
                  <li
                    className={pathnames.includes("voice-call") ? "active" : ""}
                  >
                    <Link
                      to="/pages/login-email"
                      onClick={() => onhandleCloseMenu()}
                    >
                      Login Email
                    </Link>
                  </li>
                  <li
                    className={pathnames.includes("video-call") ? "active" : ""}
                  >
                    <Link
                      to="/pages/login-phone"
                      onClick={() => onhandleCloseMenu()}
                    >
                      Login Phone
                    </Link>
                  </li>
                  <li
                    className={pathnames.includes("video-call") ? "active" : ""}
                  >
                    <Link
                      to="/pages/doctor-signup"
                      onClick={() => onhandleCloseMenu()}
                    >
                      Doctor Signup
                    </Link>
                  </li>
                  <li
                    className={pathnames.includes("video-call") ? "active" : ""}
                  >
                    <Link
                      to="/pages/patient-signup"
                      onClick={() => onhandleCloseMenu()}
                    >
                      Patient Signup
                    </Link>
                  </li>
                  <li
                    className={pathnames.includes("video-call") ? "active" : ""}
                  >
                    <Link
                      to="/pages/forgot-password"
                      onClick={() => onhandleCloseMenu()}
                    >
                      Forgot Password 1
                    </Link>
                  </li>
                  <li
                    className={pathnames.includes("video-call") ? "active" : ""}
                  >
                    <Link
                      to="/pages/forgot-password2"
                      onClick={() => onhandleCloseMenu()}
                    >
                      Forgot Password 2
                    </Link>
                  </li>
                  <li
                    className={pathnames.includes("video-call") ? "active" : ""}
                  >
                    <Link
                      to="/pages/email-otp"
                      onClick={() => onhandleCloseMenu()}
                    >
                      Email OTP
                    </Link>
                  </li>
                  <li
                    className={pathnames.includes("video-call") ? "active" : ""}
                  >
                    <Link
                      to="/pages/phone-otp"
                      onClick={() => onhandleCloseMenu()}
                    >
                      Phone OTP
                    </Link>
                  </li>
                </ul>
              ) : (
                ""
              )}
            </li>
            <li
              className={`has-submenu ${
                pathnames.includes("/error") ? "active" : ""
              }`}
            >
              <Link
                to="#"
                className={sideMenufive == "error" ? "subdrop" : ""}
                onClick={() =>
                  toggleSidebarfive(sideMenufive == "error" ? "" : "error")
                }
              >
                Error{" "}
              </Link>
              {sideMenufive == "error" ? (
                <ul
                  className={
                    sideMenufive == "error" ? "submenu d-block" : "submenu"
                  }
                >
                  <li className={pathnames.includes("invoice") ? "active" : ""}>
                    <Link
                      to="/pages/error-404"
                      onClick={() => onhandleCloseMenu()}
                    >
                      Error 404
                    </Link>
                  </li>
                  <li className={pathnames.includes("-view") ? "active" : ""}>
                    <Link
                      to="/pages/error-500"
                      onClick={() => onhandleCloseMenu()}
                    >
                      Error 500
                    </Link>
                  </li>
                </ul>
              ) : (
                ""
              )}
            </li>
            <li
              className={`${pathnames.includes("/hospitals") ? "active" : ""}`}
            >
              <Link to="/pages/hospitals" onClick={() => onhandleCloseMenu()}>
                Hospitals
              </Link>
            </li>
            <li
              className={`${pathnames.includes("/speciality") ? "active" : ""}`}
            >
              <Link to="/pages/speciality" onClick={() => onhandleCloseMenu()}>
                Speciality
              </Link>
            </li>
            <li className={`${pathnames.includes("/clinics") ? "active" : ""}`}>
              <Link to="/pages/clinics" onClick={() => onhandleCloseMenu()}>
                Clinic
              </Link>
            </li>
            <li
              className={`has-submenu ${
                pathnames.includes("/call") ? "active" : ""
              }`}
            >
              <Link
                to="#"
                className={isSideMenuthree == "call" ? "subdrop" : ""}
                onClick={() =>
                  toggleSidebarthree(isSideMenuthree == "call" ? "" : "call")
                }
              >
                Call{" "}
              </Link>
              {isSideMenuthree == "call" ? (
                <ul
                  className={
                    isSideMenuthree == "call" ? "submenu d-block" : "submenu"
                  }
                >
                  <li
                    className={pathnames.includes("voice-call") ? "active" : ""}
                  >
                    <Link
                      to="/pages/voice-call"
                      onClick={() => onhandleCloseMenu()}
                    >
                      Voice Call
                    </Link>
                  </li>
                  <li
                    className={pathnames.includes("video-call") ? "active" : ""}
                  >
                    <Link
                      to="/pages/video-call"
                      onClick={() => onhandleCloseMenu()}
                    >
                      Video Call
                    </Link>
                  </li>
                </ul>
              ) : (
                ""
              )}
            </li>

            <li
              className={`has-submenu ${
                pathnames.includes("/invoice-view") ? "active" : ""
              }`}
            >
              <Link
                to="#"
                className={isSideMenuone == "invoices" ? "subdrop" : ""}
                onMouseEnter={() =>
                  toggleSidebarone(
                    isSideMenuone == "invoices" ? "" : "invoices"
                  )
                }
              >
                Invoices{" "}
              </Link>
              {isSideMenuone == "invoices" ? (
                <ul
                  className={
                    isSideMenuone == "invoices" ? "submenu d-block" : "submenu"
                  }
                >
                  <li className={pathnames.includes("invoice") ? "active" : ""}>
                    <Link
                      to="/pages/invoice"
                      onClick={() => onhandleCloseMenu()}
                    >
                      Invoices
                    </Link>
                  </li>
                  <li className={pathnames.includes("-view") ? "active" : ""}>
                    <Link
                      to="/pages/invoice-view"
                      onClick={() => onhandleCloseMenu()}
                    >
                      Invoice View
                    </Link>
                  </li>
                </ul>
              ) : (
                ""
              )}
            </li>
          </ul>
        ) : (
          ""
        )}
      </li> */}

      <li className={`has-submenu ${url.includes("/blog") ? "active" : ""}`}>
        <Link
          to="#"
          className={isSideMenu == "blog" ? "subdrop" : ""}
          onMouseEnter={() =>
            toggleSidebar(isSideMenu == "blog" ? "submenu" : "blog")
          }
        >
          Blog <i className="fas fa-chevron-down" />
        </Link>
        {isSideMenu == "blog" && (
          <ul
            className={`${
              isSideMenu == "blog" ? "submenu d-block" : "submenu"
            }`}
          >
            <li className={pathnames.includes("blog-list") ? "active" : ""}>
              <Link to="/blog/blog-list" onClick={() => onhandleCloseMenu()}>
                Blog List
              </Link>
            </li>
            <li className={pathnames.includes("blog-grid") ? "active" : ""}>
              <Link to="/blog/blog-grid" onClick={() => onhandleCloseMenu()}>
                Blog Grid
              </Link>
            </li>
          </ul>
        )}
      </li>
      <li className="has-submenu">
        <Link
          to="#"
          // target="_blank"
          className={isSideMenu == "admin" ? "subdrop" : ""}
          onMouseEnter={() =>
            toggleSidebar(isSideMenu == "admin" ? "submenu" : "admin")
          }
        >
          Admin
          <i className="fas fa-chevron-down" />
        </Link>
        {isSideMenu == "admin" && (
          <ul
            className={`${
              isSideMenu == "admin" ? "submenu d-block" : "submenu"
            }`}
          >
            <li>
              <Link to="/admin" target="_blank">
                Admin
              </Link>
            </li>
          </ul>
        )}
      </li>
    </>
  );
};

export default NavLinks;
