import React, { useState } from "react";
import { Link } from "react-router-dom";
import logo from "../../assets/img/logo.png";
import logosvg from "../../assets/img/logo.svg";
import { useEffect } from "react";

import AOS from "aos";
import "aos/dist/aos.css";
import { X } from "react-feather";

import Chart from "./patients/dashboard/chart";
import Notification from "./patients/dashboard/notification";
import NavLinks from "./common/nav";
import ImageWithBasePath from "../../components/imageWithBasePath";
import DarkModeToggle from "./dark-mode";

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    AOS.init({
      duration: 1200,
      once: true,
    });
  }, []);

  const pathnames = window.location.pathname;
  const OnHandleMobileMenu = () => {
    const root = document.getElementsByTagName("html")[0];
    root.classList.add("menu-opened");
  };

  const OnhandleCloseMenu = () => {
    const root = document.getElementsByTagName("html")[0];
    root.classList.remove("menu-opened");
  };

  //nav transparent

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [_button, setButton] = useState(true);
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [navbar, setNavbar] = useState(false);

  const ShowButton = () => {
    if (window.innerWidth <= 960) {
      setButton(false);
    } else {
      setButton(true);
    }
  };

  useEffect(() => {
    ShowButton();
  }, []);
  window.addEventListener("resize", ShowButton);

  const ChangeBackground = () => {
    if (window.scrollY >= 95) {
      setNavbar(true);
    } else {
      setNavbar(false);
    }
  };
  window.addEventListener("scroll", ChangeBackground);
  useEffect(() => {
    const HandleScroll = () => {
      const scrollTop = window.scrollY;
      setIsScrolled(scrollTop > 0);
    };
    window.addEventListener("scroll", HandleScroll);
    return () => {
      window.removeEventListener("scroll", HandleScroll);
    };
  }, []);
  return (
    <>
      {!pathnames.includes("home1") && (
        <header
          className={`header header header-custom header-fixed inner-header relative
           ${isScrolled ? "pharmacy-header" : ""} `}
        >
          <div className="container">
            <nav className={`navbar navbar-expand-lg header-nav`}>
              <div className="navbar-header">
                <Link
                  to="#"
                  id="mobile_btn"
                  onClick={() => OnHandleMobileMenu()}
                >
                  {/*menu hamburguer no celular abaixo span 3 vezes*/}
                  <span className="bar-icon">
                    <span></span>
                    <span></span>
                    <span></span>
                  </span>
                </Link>
                <Link to="/home-2" className="navbar-brand logo">
                  <img src={logosvg} className="img-fluid" alt="Logo" />
                </Link>
              </div>
              <div className="main-menu-wrapper">
                {/* menu abaixo é para celular */}
                <div className="menu-header">
                  <Link to="/home-2" className="menu-logo">
                    <img src={logo} className="img-fluid" alt="Logo" />
                  </Link>
                  <Link
                    to="#"
                    id="menu_close"
                    className="menu-close"
                    onClick={() => OnhandleCloseMenu()}
                  >
                    <X size={20} />
                  </Link>
                </div>

                {/* aqui é o NavLinks que tem os menus do topo */}
                <ul className={`main-nav `}>
                  <NavLinks />
                </ul>
              </div>
              <ul className="nav header-navbar-rht">
                <li className="header-theme noti-nav">
                  <DarkModeToggle />
                </li>
                <Notification />

                {/* Messages */}
                <li className="nav-item noti-nav me-3 pe-0">
                  <Link
                    to="/doctor/chat-doctor"
                    className="dropdown-toggle nav-link active-dot active-dot-success p-0"
                  >
                    <i className="isax isax-message-2" />
                  </Link>
                </li>
                {/* /Messages */}
                {/* Cart */}
                <Chart />
                {/* /Cart */}
                {/* User Menu */}
                <li className="nav-item dropdown has-arrow logged-item">
                  <Link
                    to="#"
                    className="nav-link ps-0"
                    data-bs-toggle="dropdown"
                    aria-expanded="false"
                  >
                    <span className="user-img">
                      <ImageWithBasePath
                        className="rounded-circle"
                        src="assets/img/doctors-dashboard/doctor-profile-img.jpg"
                        width={31}
                        alt="Darren Elder"
                      />
                    </span>
                  </Link>
                  <div className="dropdown-menu dropdown-menu-end">
                    <div className="user-header">
                      <div className="avatar avatar-sm">
                        <ImageWithBasePath
                          src="assets/img/doctors-dashboard/doctor-profile-img.jpg"
                          alt="User Image"
                          className="avatar-img rounded-circle"
                        />
                      </div>
                      <div className="user-text">
                        <h6>Dr Edalin Hendry</h6>
                        <p className="text-muted mb-0">Doctor</p>
                      </div>
                    </div>
                    <Link
                      className="dropdown-item"
                      to="/doctor/doctor-dashboard"
                    >
                      Dashboard
                    </Link>
                    <Link
                      className="dropdown-item"
                      to="/doctor/profile-setting"
                    >
                      Profile Settings
                    </Link>
                    <Link className="dropdown-item" to="/login">
                      Logout
                    </Link>
                  </div>
                </li>
                {/* /User Menu */}
              </ul>
            </nav>
          </div>
        </header>
      )}
    </>
  );
};

export default Header;
