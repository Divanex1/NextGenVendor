import React from 'react'
import logo from '../../assets/images/logo.png'
import { Link, useLocation } from 'react-router-dom';

const Sidebar = () => {
    const location = useLocation();

    const onClickaddBodyClass = () => {
        let w = window.innerWidth;
        if (w < 1200) {
            document?.body?.classList?.toggle("resize-menu");
            return;
        }
        document.body.classList.add("resize-menu");
    };

    return (
        <>
            <div className="dash-menu">
                <div className="dashbord-logo">
                    <Link to="/" className="brand-logo">
                        <img src={logo} alt="logo" />
                    </Link>
                    <a
                        onClick={onClickaddBodyClass}
                        className="toggle mble-tog"
                        aria-expanded="false"
                    >
                        <i className="fa fa-times" />
                    </a>
                </div>
                <nav className="nav-menu navbar navbar-expand-lg" id="navbar">
                    <ul>
                        <li className={`nav-item ${location.pathname === '/' ? "active" : ""}`}>
                            <Link to="/" className="nav-link">
                                <span>
                                    <i className="far fa-tachometer-alt-slowest icon me-2" />
                                    Dashboard
                                </span>
                            </Link>
                        </li>
                        <li className={`nav-item ${location.pathname === '/product-list' ? "active" : ""}`}>
                            <Link className="nav-link" to="/product-list">
                                <span>
                                    <i className="fa fa-archive icon me-2" />
                                    Products List
                                </span>
                            </Link>
                        </li>
                        <li className={`nav-item ${location.pathname === '/add-product' ? "active" : ""}`}>
                            <Link className="nav-link" to="/add-product">
                                <span>
                                    <i className="fa fa-plus-circle icon me-2" />
                                    Add product
                                </span>
                            </Link>
                        </li>
                        <li className={`nav-item ${location.pathname === '/order-list' ? "active" : ""}`}>
                            <Link className="nav-link" to="/order-list">
                                <span>
                                    <i className="fas fa-clipboard-list icon me-2" />
                                    Order List
                                </span>
                            </Link>
                        </li>
                        <li className={`nav-item ${location.pathname === '/complaints' ? "active" : ""}`}>
                            <Link className="nav-link" to="/complaints">
                                <span>
                                    <i className="fas fa-clipboard-list icon me-2" />
                                    Complaints
                                </span>
                            </Link>
                        </li>
                        <li className={`nav-item ${location.pathname === '/add-complaint' ? "active" : ""}`}>
                            <Link className="nav-link" to="/add-complaint">
                                <span>
                                    <i className="fas fa-clipboard-list icon me-2" />
                                   Add Complaint
                                </span>
                            </Link>
                        </li>
                        <li className={`nav-item  ${location.pathname === '/profile' ? "active" : ""}`}>
                            <Link className="nav-link" to="/profile">
                                <span>
                                    <i className="fa fa-user-circle icon me-2" />
                                    Profile
                                </span>
                            </Link>
                        </li>
                    </ul>
                </nav>
            </div>
        </>
    )
}

export default Sidebar