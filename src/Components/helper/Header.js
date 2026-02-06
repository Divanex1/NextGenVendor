import React, { useEffect, useRef, useState } from 'react';
import avtar from '../../assets/images/avtar.png'
import logoutImg from '../../assets/images/logout.svg';
import { Link, useNavigate } from 'react-router-dom';
import { useProfile } from '../Context/ProfileContext';
import { imgUrl } from '../Services/api';
import { io } from "socket.io-client";
import { getData } from '../Services/api';
import { getSocket } from '../../../src/Components/Services/socket';

const Header = () => {
    const navigate = useNavigate();
    const removeClass = (e) => {
        document?.body?.classList?.toggle("resize-menu");
    };

    const handleLogout = (e) => {
        e.preventDefault();
        // Remove modal backdrop
        const modalBackdrop = document.querySelector('.modal-backdrop');
        modalBackdrop?.remove();
        document.body.classList.remove('modal-open');
        localStorage.removeItem('vendorToken');
        navigate('/login')
    }

    const { profile, fetchProfile } = useProfile();
    const [unreadCount, setUnreadCount] = useState(0);
    const socketRef = useRef(null);

    const fetchUnreadNotifications = async () => {
    try {
        const token = localStorage.getItem("vendorToken");
        const response = await getData('/admin/notification/unread-count');
        setUnreadCount(response.unreadCount || 0);
    } catch (err) {
        console.error("Error fetching unread notifications:", err);
    }
};


   useEffect(() => {

  // Initialize socket connection
 const socket = getSocket(); 


  // Fetch initial data
  fetchProfile();
  fetchUnreadNotifications();

    // Play notification sound
    const playSound = () => {
      const audio = new Audio('/notification.wav'); // Path relative to public/
      audio.play().catch(err => console.error("Sound play error:", err));
    };
    

  // Listen for real-time notifications
  socket.on("notification-count", (data) => {
    console.log("New notification:", data);
    playSound();
    setUnreadCount((prev) => prev + 1);
  });

  // Cleanup on unmount
  return () => {
    socket.disconnect();
  };
}, []);

    return (
        <>
            <header className="header">
                <div className="navbar-header">
                    <div className="header-lft">
                        <a onClick={removeClass} className="toggle" aria-expanded="false">
                            <span />
                            <span />
                            <span />
                        </a>
                    </div>
                    <div className="header-right">
                        <ul className="header-right-menu">
                            <li className="header-right-item">
                                <Link to="/notification" className="bell-btn">
                                    <i className="fa fa-bell" />
                                      <span>{unreadCount}</span>
                                </Link>
                            </li>
                            <li className="nav-item dropdown header-right-item">
                                <a
                                    className="nav-link dropdown-toggle"
                                    href="#"
                                    id="profileDropdown"
                                    role="button"
                                    data-bs-toggle="dropdown"
                                    aria-expanded="false"
                                >
                                    <img src={profile.profile_img ? `${imgUrl}/${profile.profile_img}` : avtar} alt="avtar" />
                                    <div className="header-right-content">
                                        <h5>{profile?.first_name}{" "}{profile?.last_name}</h5>
                                        <p>Vender</p>
                                    </div>
                                </a>
                                <ul
                                    className="dropdown-menu border-0 bsb-zoomIn"
                                    aria-labelledby="profileDropdown"
                                >
                                    <li>
                                        <Link className="dropdown-item" to="/profile">
                                            <i className="far fa-user-circle me-2" />
                                            Profile
                                        </Link>
                                    </li>
                                    <li>
                                        <a
                                            className="dropdown-item"
                                            href="#"
                                            data-bs-toggle="modal"
                                            data-bs-target="#logout"
                                        >
                                            <i className="fa fa-sign-out me-2" />
                                            Logout
                                        </a>
                                    </li>
                                </ul>
                            </li>
                        </ul>
                    </div>
                </div>
            </header>
            {/* logout-modal-start */}
            <div
                className="modal fade logout-popup"
                id="logout"
                tabIndex={-1}
                aria-labelledby="exampleModalLabel"
                aria-hidden="true"
            >
                <div className="modal-dialog modal-dialog-centered">
                    <div className="modal-content">
                        <div className="modal-header">
                            <h1 className="modal-title" id="">
                                {" "}
                                Logout Accout
                            </h1>
                            <button
                                type="button"
                                className="btn-close"
                                data-bs-dismiss="modal"
                                aria-label="Close"
                            >
                                <i className="fa fa-times" />
                            </button>
                        </div>
                        <div className="modal-body">
                            <img src={logoutImg} alt="logout" />
                            <p>
                                Are you sure you want to logout? Once you logout you need to login
                                again. Are you OK?
                            </p>
                            <a
                                href="#"
                                className="main-btn warning me-2"
                                data-bs-dismiss="modal"
                            >
                                Cancel
                            </a>
                            <button type='button' onClick={handleLogout} className="main-btn danger">
                                Yes, Logout!
                            </button>
                        </div>
                    </div>
                </div>
            </div>
            {/* logout-modal-end */}
        </>
    )
}

export default Header