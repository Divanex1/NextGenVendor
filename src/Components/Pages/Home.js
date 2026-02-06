import React, { useEffect, useState } from 'react';
import '../../assets/css/dashboard.css';
import '../../assets/css/dashboard-responsive.css';
import { getData } from '../Services/api';

const Home = () => {
    const [dashboardData, setdashboardData] = useState([]);

     const fetchDashboardData = async () => {
        try {
          const res = await getData(`/vendor-order/dashboard`);
          console.log("Orders response:", res);
          setdashboardData(res?.data || []);
        } catch (error) {
          console.error("Error fetching orders", error);
        }
      };
  useEffect(() => {
    fetchDashboardData();
  }, []);

    return (
        <>
            <section className="main-wrapper">
                <div className="container-fluid">
                    <div className="row">
                        <div className="col-lg-6">
                            <h3 className="dash-title">Dashboard</h3>
                            <div className="custom-bredcump">
                                <ol className="breadcrumb">
                                    <li className="breadcrumb-item active" aria-current="page">
                                        Dashboard
                                    </li>
                                </ol>
                            </div>
                        </div>
                        <div className="col-lg-6 text-end" />
                    </div>
                    <div className="row">
                        <div className="col-lg-3 col-md-4 col-sm-6">
                            <div className="dashbord-card blu">
                                <span className="fa fa-archive" />
                                <div>
                                    <p>Total Product</p>
                                    <h6>{dashboardData.totalProducts}</h6>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-3 col-md-4 col-sm-6">
                            <div className="dashbord-card rxd">
                                <span className="fa fa-times" />
                                <div>
                                    <p>Out Off Stock Products</p>
                                    <h6>{dashboardData.outOfStockProducts}</h6>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-3 col-md-4 col-sm-6">
                            <div className="dashbord-card grn">
                                <span className="far fa-file-alt" />
                                <div>
                                    <p>Total Orders</p>
                                    <h6>{dashboardData.totalOrders}</h6>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-3 col-md-4 col-sm-6">
                            <div className="dashbord-card yllw">
                                <span className="far fa-file-alt" />
                                <div>
                                    <p>Total Today Orders</p>
                                    <h6>{dashboardData.todayOrders}</h6>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-8">
                            <div className="cards">
                                <div className="cards-header">
                                    <h5>Top Selling Products</h5>
                                </div>
                                <div className="cards-body assessments">
                                    <canvas id="produc-selling" />
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-4">
                            <div className="cards">
                                <div className="cards-header">
                                    <h5>Product Status</h5>
                                </div>
                                <div className="cards-body candidates">
                                    <div>
                                        <canvas id="candidates-chart" width={400} height={400} />
                                    </div>
                                    <div className="revenue-box">
                                        <h6>Total Revenue</h6>
                                        <h3>₹{dashboardData.totalRevenue?.toFixed(2) || "0.00"}</h3>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-12">
                            <div className="cards">
                                <div className="cards-header">
                                    <h5>Sales Overview</h5>
                                    <div>
                                        <select name="" id="" className="form-select">
                                            <option value="">Jan 01 - Jan 19</option>
                                            <option value="">Jan 20 - Jan 30</option>
                                        </select>
                                    </div>
                                </div>
                                <div className="cards-body candidates">
                                    <div id="sales-overview" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>

    )
}

export default Home